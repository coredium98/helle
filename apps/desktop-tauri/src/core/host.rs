use rusqlite::{params, Connection};
use serde::{Deserialize, Serialize};
use serde_json::json;
use std::fs;
use std::path::{Path, PathBuf};
use std::process::Command;
use std::sync::Mutex;
use std::time::{Duration, SystemTime, UNIX_EPOCH};

pub const APP_STORAGE_FOLDER_NAME: &str = "Helle";
pub const SQLITE_FILENAME: &str = "helle-state.sqlite";
pub const LEGACY_JSON_FILENAME: &str = "learner-snapshot.json";
pub const CREDENTIAL_SERVICE: &str = "com.coredium98.helle";
pub const CREDENTIAL_ACCOUNT: &str = "byok_openai_api_key";
pub const ALLOWED_EXTERNAL_URL_PREFIX: &str = "https://github.com/coredium98/helle/";
pub const WINDOWS_VOICE_SETTINGS_URL: &str = "ms-settings:speech";
pub const MACOS_VOICE_SETTINGS_URL: &str =
    "x-apple.systempreferences:com.apple.Accessibility-Settings.extension?SpokenContent";
pub const DEFAULT_AI_ENDPOINT: &str = "https://api.openai.com/v1/chat/completions";
pub const DEFAULT_AI_MODEL: &str = "gpt-4o-mini";
pub const AI_REQUEST_TIMEOUT_MS: u64 = 8000;
pub const WINDOW_INITIAL_WIDTH_PX: u32 = 1440;
pub const WINDOW_INITIAL_HEIGHT_PX: u32 = 900;
pub const WINDOW_MIN_WIDTH_PX: u32 = 1020;
pub const WINDOW_MIN_HEIGHT_PX: u32 = 660;
pub const TOPBAR_HEIGHT_PX: f64 = 56.0;
pub const RESIZE_PERIMETER_PX: f64 = 5.0;

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct TitlebarInteractiveRect {
    pub x: f64,
    pub y: f64,
    pub width: f64,
    pub height: f64,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub struct HostBootstrapStatus {
    pub platform: String,
    pub has_premium_german_voice: bool,
    pub has_premium_voice: bool,
    pub active_voice_name: String,
    pub active_voice_identifier: Option<String>,
    pub has_keychain_api_key: bool,
    pub has_stored_api_credential: bool,
    pub supports_speech_recognition: bool,
}

#[derive(Debug)]
struct TitlebarHitState {
    drag_band_height: f64,
    interactive_rects: Vec<TitlebarInteractiveRect>,
}

pub struct HelleRustHost {
    sqlite_path: PathBuf,
    legacy_json_path: PathBuf,
    db_guard: Mutex<()>,
    titlebar_state: Mutex<TitlebarHitState>,
}

impl HelleRustHost {
    pub fn default_storage_dir() -> PathBuf {
        dirs::data_dir()
            .unwrap_or_else(std::env::temp_dir)
            .join(APP_STORAGE_FOLDER_NAME)
    }

    pub fn new(storage_dir: PathBuf) -> Self {
        let sqlite_path = storage_dir.join(SQLITE_FILENAME);
        let legacy_json_path = storage_dir.join(LEGACY_JSON_FILENAME);
        Self {
            sqlite_path,
            legacy_json_path,
            db_guard: Mutex::new(()),
            titlebar_state: Mutex::new(TitlebarHitState {
                drag_band_height: TOPBAR_HEIGHT_PX,
                interactive_rects: Vec::new(),
            }),
        }
    }

    pub fn sqlite_path(&self) -> &Path {
        &self.sqlite_path
    }

    pub fn current_platform_code() -> &'static str {
        if cfg!(target_os = "windows") {
            "windows"
        } else if cfg!(target_os = "macos") {
            "macos"
        } else {
            "web"
        }
    }

    fn unix_timestamp_secs() -> f64 {
        SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .map(|d| d.as_secs_f64())
            .unwrap_or(0.0)
    }

    fn open_initialized_connection(&self) -> Result<Connection, String> {
        if let Some(parent) = self.sqlite_path.parent() {
            fs::create_dir_all(parent).map_err(|e| format!("Failed to create storage dir: {e}"))?;
        }
        let conn = Connection::open(&self.sqlite_path)
            .map_err(|e| format!("Failed to open SQLite database: {e}"))?;
        conn.execute_batch(
            "CREATE TABLE IF NOT EXISTS learner_snapshots (
                singleton_id INTEGER PRIMARY KEY CHECK (singleton_id = 1),
                payload_json TEXT NOT NULL,
                updated_at REAL NOT NULL
            );
            CREATE TABLE IF NOT EXISTS host_credentials (
                service TEXT NOT NULL,
                account TEXT NOT NULL,
                secret_value TEXT NOT NULL,
                updated_at REAL NOT NULL,
                PRIMARY KEY (service, account)
            );",
        )
        .map_err(|e| format!("Failed to initialize SQLite tables: {e}"))?;
        Ok(conn)
    }

    pub fn save_snapshot_json(&self, payload_json: &str) -> Result<(), String> {
        let _lock = self
            .db_guard
            .lock()
            .map_err(|_| "Persistence mutex poisoned".to_string())?;
        let conn = self.open_initialized_connection()?;
        conn.execute(
            "INSERT INTO learner_snapshots (singleton_id, payload_json, updated_at)
             VALUES (1, ?1, ?2)
             ON CONFLICT(singleton_id) DO UPDATE SET
                 payload_json = excluded.payload_json,
                 updated_at = excluded.updated_at;",
            params![payload_json, Self::unix_timestamp_secs()],
        )
        .map_err(|e| format!("Failed to persist snapshot JSON: {e}"))?;
        Ok(())
    }

    pub fn load_snapshot_json(&self) -> Option<String> {
        {
            let _lock = self.db_guard.lock().ok()?;
            if self.sqlite_path.exists() {
                if let Ok(conn) = self.open_initialized_connection() {
                    let result: Result<String, _> = conn.query_row(
                        "SELECT payload_json FROM learner_snapshots WHERE singleton_id = 1 LIMIT 1;",
                        [],
                        |row| row.get(0),
                    );
                    if let Ok(json_text) = result {
                        return Some(json_text);
                    }
                }
            }
        }

        if self.legacy_json_path.exists() {
            if let Ok(legacy_text) = fs::read_to_string(&self.legacy_json_path) {
                let _ = self.save_snapshot_json(&legacy_text);
                return Some(legacy_text);
            }
        }
        None
    }

    pub fn save_api_credential(&self, api_key: &str) -> Result<bool, String> {
        let trimmed = api_key.trim();
        if trimmed.is_empty() {
            return Ok(false);
        }
        let _lock = self
            .db_guard
            .lock()
            .map_err(|_| "Persistence mutex poisoned".to_string())?;
        let conn = self.open_initialized_connection()?;
        conn.execute(
            "INSERT INTO host_credentials (service, account, secret_value, updated_at)
             VALUES (?1, ?2, ?3, ?4)
             ON CONFLICT(service, account) DO UPDATE SET
                 secret_value = excluded.secret_value,
                 updated_at = excluded.updated_at;",
            params![
                CREDENTIAL_SERVICE,
                CREDENTIAL_ACCOUNT,
                trimmed,
                Self::unix_timestamp_secs()
            ],
        )
        .map_err(|e| format!("Failed to store API credential: {e}"))?;
        Ok(true)
    }

    pub fn read_api_credential(&self) -> Option<String> {
        let _lock = self.db_guard.lock().ok()?;
        if !self.sqlite_path.exists() {
            return None;
        }
        let conn = self.open_initialized_connection().ok()?;
        conn.query_row(
            "SELECT secret_value FROM host_credentials WHERE service = ?1 AND account = ?2 LIMIT 1;",
            params![CREDENTIAL_SERVICE, CREDENTIAL_ACCOUNT],
            |row| row.get::<_, String>(0),
        )
        .ok()
        .filter(|s| !s.is_empty())
    }

    pub fn clear_api_credential(&self) -> Result<(), String> {
        let _lock = self
            .db_guard
            .lock()
            .map_err(|_| "Persistence mutex poisoned".to_string())?;
        if !self.sqlite_path.exists() {
            return Ok(());
        }
        let conn = self.open_initialized_connection()?;
        conn.execute(
            "DELETE FROM host_credentials WHERE service = ?1 AND account = ?2;",
            params![CREDENTIAL_SERVICE, CREDENTIAL_ACCOUNT],
        )
        .map_err(|e| format!("Failed to clear API credential: {e}"))?;
        Ok(())
    }

    pub fn build_host_status(&self) -> HostBootstrapStatus {
        let has_key = self.read_api_credential().is_some();
        let platform = Self::current_platform_code().to_string();
        let voice_name = if cfg!(target_os = "windows") {
            "Microsoft Natural WebView2".to_string()
        } else {
            "System WebSpeech".to_string()
        };
        HostBootstrapStatus {
            platform,
            has_premium_german_voice: true,
            has_premium_voice: true,
            active_voice_name: voice_name,
            active_voice_identifier: None,
            has_keychain_api_key: has_key,
            has_stored_api_credential: has_key,
            supports_speech_recognition: true,
        }
    }

    pub fn build_initialization_script(&self) -> String {
        let status = self.build_host_status();
        let status_json = serde_json::to_string(&status).unwrap_or_else(|_| "{}".to_string());
        let mut script = format!("window.helleNativeStatus = {status_json};");
        if let Some(saved_snapshot) = self.load_snapshot_json() {
            if let Ok(encoded_literal) = serde_json::to_string(&saved_snapshot) {
                script.push_str(&format!("window.helleNativeSnapshot = {encoded_literal};"));
            }
        }
        script
    }

    pub fn update_titlebar_hit_regions(
        &self,
        drag_band_height: Option<f64>,
        rects: Vec<TitlebarInteractiveRect>,
    ) {
        if let Ok(mut guard) = self.titlebar_state.lock() {
            if let Some(h) = drag_band_height {
                if h > 0.0 {
                    guard.drag_band_height = h;
                }
            }
            guard.interactive_rects = rects;
        }
    }

    pub fn is_allowed_external_url(raw_url: &str) -> bool {
        let trimmed = raw_url.trim();
        trimmed.starts_with(ALLOWED_EXTERNAL_URL_PREFIX)
            && !trimmed.contains('"')
            && !trimmed.contains('\'')
            && !trimmed.contains('\n')
            && !trimmed.contains('\r')
    }

    pub fn open_voice_settings() -> Result<(), String> {
        let uri = if cfg!(target_os = "windows") {
            WINDOWS_VOICE_SETTINGS_URL
        } else {
            MACOS_VOICE_SETTINGS_URL
        };
        Self::launch_os_uri(uri)
    }

    pub fn open_external_url(raw_url: &str) -> Result<bool, String> {
        if !Self::is_allowed_external_url(raw_url) {
            return Ok(false);
        }
        Self::launch_os_uri(raw_url.trim())?;
        Ok(true)
    }

    fn launch_os_uri(uri: &str) -> Result<(), String> {
        #[cfg(target_os = "windows")]
        {
            Command::new("explorer.exe")
                .arg(uri)
                .spawn()
                .map_err(|e| format!("Failed to open URI via explorer.exe: {e}"))?;
            return Ok(());
        }
        #[cfg(target_os = "macos")]
        {
            Command::new("open")
                .arg(uri)
                .spawn()
                .map_err(|e| format!("Failed to open URI via macOS open: {e}"))?;
            return Ok(());
        }
        #[cfg(not(any(target_os = "windows", target_os = "macos")))]
        {
            Command::new("xdg-open")
                .arg(uri)
                .spawn()
                .map_err(|e| format!("Failed to open URI via xdg-open: {e}"))?;
            Ok(())
        }
    }

    pub fn complete_ai_json_prompt(
        &self,
        prompt: &str,
        endpoint_override: Option<&str>,
    ) -> Option<String> {
        let api_key = self.read_api_credential()?;
        let endpoint = endpoint_override.unwrap_or(DEFAULT_AI_ENDPOINT);
        let mut cfg_builder = ureq::Agent::config_builder()
            .timeout_global(Some(Duration::from_millis(AI_REQUEST_TIMEOUT_MS)));
        if endpoint.starts_with("http://127.0.0.1:") {
            cfg_builder = cfg_builder.proxy(None);
        }
        let agent: ureq::Agent = cfg_builder.build().into();
        let body = json!({
            "model": DEFAULT_AI_MODEL,
            "response_format": { "type": "json_object" },
            "messages": [
                { "role": "user", "content": prompt }
            ]
        });

        let mut response = agent
            .post(endpoint)
            .header("Content-Type", "application/json")
            .header("Authorization", &format!("Bearer {api_key}"))
            .send_json(&body)
            .ok()?;
        let parsed: serde_json::Value = response.body_mut().read_json().ok()?;
        parsed
            .get("choices")
            .and_then(|c| c.get(0))
            .and_then(|first| first.get("message"))
            .and_then(|msg| msg.get("content"))
            .and_then(|content| content.as_str())
            .map(ToString::to_string)
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::io::{Read, Write};
    use std::net::TcpListener;
    use std::sync::atomic::{AtomicU64, Ordering};

    static TEST_COUNTER: AtomicU64 = AtomicU64::new(1);

    fn make_temp_host_dir(label: &str) -> PathBuf {
        let id = TEST_COUNTER.fetch_add(1, Ordering::SeqCst);
        let pid = std::process::id();
        let dir = std::env::temp_dir().join(format!("helle-rust-test-{label}-{pid}-{id}"));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(&dir).expect("create temp test directory");
        dir
    }

    #[test]
    fn persists_and_restores_real_sqlite_snapshot_across_cold_restart() {
        let dir = make_temp_host_dir("sqlite-roundtrip");
        let payload = r#"{"schemaVersion":2,"settings":{"uiLocale":"fr","activeTargetLanguage":"ar"}}"#;

        {
            let host = HelleRustHost::new(dir.clone());
            host.save_snapshot_json(payload)
                .expect("save snapshot to bundled SQLite3");
            assert!(host.sqlite_path().exists());
        }

        let cold_restarted_host = HelleRustHost::new(dir.clone());
        let loaded = cold_restarted_host
            .load_snapshot_json()
            .expect("load persisted snapshot after restart");
        assert_eq!(loaded, payload);
        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn migrates_legacy_json_snapshot_into_sqlite_store_automatically() {
        let dir = make_temp_host_dir("legacy-migration");
        let legacy_json = r#"{"schemaVersion":1,"settings":{"uiLocale":"en"}}"#;
        fs::write(dir.join(LEGACY_JSON_FILENAME), legacy_json).expect("write legacy json");

        let host = HelleRustHost::new(dir.clone());
        let migrated = host.load_snapshot_json().expect("migrate legacy json");
        assert_eq!(migrated, legacy_json);
        assert!(host.sqlite_path().exists());

        let _ = fs::remove_file(dir.join(LEGACY_JSON_FILENAME));
        let reloaded_from_sqlite = host
            .load_snapshot_json()
            .expect("read migrated snapshot directly from SQLite");
        assert_eq!(reloaded_from_sqlite, legacy_json);
        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn stores_clears_credentials_and_emits_bootstrap_initialization_script() {
        let dir = make_temp_host_dir("credentials");
        let host = HelleRustHost::new(dir.clone());

        assert!(!host.build_host_status().has_stored_api_credential);
        assert!(host.save_api_credential("sk-real-test-credential").unwrap());
        assert!(host.build_host_status().has_stored_api_credential);
        assert_eq!(
            host.read_api_credential().as_deref(),
            Some("sk-real-test-credential")
        );

        host.save_snapshot_json(r#"{"schemaVersion":2}"#).unwrap();
        let init_js = host.build_initialization_script();
        assert!(init_js.contains("window.helleNativeStatus ="));
        assert!(init_js.contains("\"hasStoredApiCredential\":true"));
        assert!(init_js.contains("window.helleNativeSnapshot ="));

        host.clear_api_credential().unwrap();
        assert!(!host.build_host_status().has_stored_api_credential);
        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn enforces_strict_github_prefix_allowlist_for_external_urls() {
        assert!(HelleRustHost::is_allowed_external_url(
            "https://github.com/coredium98/helle/releases"
        ));
        assert!(HelleRustHost::is_allowed_external_url(
            "https://github.com/coredium98/helle/releases/tag/v1.8.0"
        ));
        assert!(!HelleRustHost::is_allowed_external_url(
            "https://evil.example.com/helle"
        ));
        assert!(!HelleRustHost::is_allowed_external_url("file:///C:/Windows/System32/cmd.exe"));
        assert!(!HelleRustHost::is_allowed_external_url(
            "https://github.com/coredium98/helle/releases\" && calc.exe"
        ));
    }

    #[test]
    fn completes_ai_json_prompt_over_real_tcp_http_socket() {
        let dir = make_temp_host_dir("tcp-ai");
        let host = HelleRustHost::new(dir.clone());
        host.save_api_credential("sk-tcp-integration-key").unwrap();

        let listener = TcpListener::bind("127.0.0.1:0").expect("bind ephemeral localhost TCP port");
        let port = listener.local_addr().unwrap().port();
        let server_thread = std::thread::spawn(move || {
            let (mut stream, _) = listener.accept().expect("accept HTTP client");
            let mut accumulated = Vec::new();
            let mut chunk = [0u8; 1024];
            loop {
                let n = stream.read(&mut chunk).unwrap_or(0);
                if n == 0 {
                    break;
                }
                accumulated.extend_from_slice(&chunk[..n]);
                let text = String::from_utf8_lossy(&accumulated);
                if let Some(header_end) = text.find("\r\n\r\n") {
                    let headers = &text[..header_end];
                    let content_len = headers
                        .lines()
                        .find_map(|line| {
                            let lower = line.to_ascii_lowercase();
                            lower
                                .strip_prefix("content-length:")
                                .and_then(|v| v.trim().parse::<usize>().ok())
                        })
                        .unwrap_or(0);
                    if accumulated.len() >= header_end + 4 + content_len {
                        break;
                    }
                }
            }
            let req_str = String::from_utf8_lossy(&accumulated);
            assert!(
                req_str.to_ascii_lowercase().contains("authorization: bearer sk-tcp-integration-key")
            );

            let response_json = r#"{"choices":[{"message":{"content":"{\"german\":\"Ich fahre mit der U-Bahn.\"}"}}]}"#;
            let http_reply = format!(
                "HTTP/1.1 200 OK\r\nContent-Type: application/json\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{}",
                response_json.len(),
                response_json
            );
            stream.write_all(http_reply.as_bytes()).unwrap();
            stream.flush().unwrap();
        });

        let endpoint = format!("http://127.0.0.1:{port}/v1/chat/completions");
        let content = host
            .complete_ai_json_prompt("Generate one A1 Berlin sentence", Some(&endpoint))
            .expect("receive real HTTP JSON completion");
        assert_eq!(content, r#"{"german":"Ich fahre mit der U-Bahn."}"#);
        server_thread.join().unwrap();
        let _ = fs::remove_dir_all(&dir);
    }
}

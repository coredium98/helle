pub mod core;

use crate::core::host::{HelleRustHost, TitlebarInteractiveRect};
use serde_json::{json, Value};
use std::sync::Arc;
use tauri::{AppHandle, Manager, State, Theme, WindowEvent};

fn dispatch_web_event(app: &AppHandle, event_name: &str, detail: &Value) {
    if let (Some(win), Ok(detail_json)) = (app.get_webview_window("main"), serde_json::to_string(detail)) {
        let js = format!("window.dispatchEvent(new CustomEvent('{event_name}', {{ detail: {detail_json} }}));");
        let _ = win.eval(&js);
    }
}

#[tauri::command]
async fn helle_ipc(
    app: AppHandle,
    host: State<'_, Arc<HelleRustHost>>,
    command: String,
    payload: Option<Value>,
) -> Result<Value, String> {
    let p = payload.unwrap_or_else(|| json!({}));

    match command.as_str() {
        "getHostBootstrap" => {
            let val = serde_json::to_value(host.build_host_status()).map_err(|e| e.to_string())?;
            dispatch_web_event(&app, "helle:hostBootstrap", &val);
            Ok(val)
        }
        "persistSnapshot" => {
            if let Some(s) = p.get("payloadJson").and_then(Value::as_str).or_else(|| p.as_str()) {
                host.save_snapshot_json(s)?;
            }
            Ok(json!({ "ok": true }))
        }
        "syncAppearance" => {
            if let (Some(theme_str), Some(win)) = (p.get("theme").and_then(Value::as_str), app.get_webview_window("main")) {
                let theme = if theme_str == "slate-dark" { Some(Theme::Dark) } else { Some(Theme::Light) };
                let _ = win.set_theme(theme);
            }
            Ok(json!({ "ok": true }))
        }
        "syncTitlebarHitRegions" => {
            let band = p.get("dragBandHeight").and_then(Value::as_f64);
            let rects: Vec<TitlebarInteractiveRect> = p
                .get("interactiveRects")
                .cloned()
                .and_then(|v| serde_json::from_value(v).ok())
                .unwrap_or_default();
            host.update_titlebar_hit_regions(band, rects);
            Ok(json!({ "ok": true }))
        }
        "beginWindowDrag" => {
            if let Some(win) = app.get_webview_window("main") {
                let _ = win.start_dragging();
            }
            Ok(json!({ "ok": true }))
        }
        "zoomWindow" => {
            if let Some(win) = app.get_webview_window("main") {
                let _ = if win.is_maximized().unwrap_or(false) { win.unmaximize() } else { win.maximize() };
            }
            Ok(json!({ "ok": true }))
        }
        "performWindowClose" => {
            if let Some(win) = app.get_webview_window("main") {
                let _ = win.close();
            }
            Ok(json!({ "ok": true }))
        }
        "speakText" | "stopSpeaking" | "startSpeechRecognition" | "stopSpeechRecognition" => {
            Ok(json!({ "ok": true, "delegatedToWebSpeech": true }))
        }
        "openVoiceSettings" => {
            HelleRustHost::open_voice_settings()?;
            Ok(json!({ "ok": true }))
        }
        "openExternalUrl" => {
            let ok = p.get("url").and_then(Value::as_str).map(HelleRustHost::open_external_url).transpose()?.unwrap_or(false);
            Ok(json!({ "ok": ok }))
        }
        "saveApiCredential" => {
            let ok = p.get("apiKey").and_then(Value::as_str).map(|k| host.save_api_credential(k)).transpose()?.unwrap_or(false);
            Ok(json!({ "ok": ok }))
        }
        "clearApiCredential" => {
            host.clear_api_credential()?;
            Ok(json!({ "ok": true }))
        }
        "completeAiJsonPrompt" => {
            let request_id = p.get("requestId").and_then(Value::as_str).unwrap_or("").to_string();
            let prompt = p.get("prompt").and_then(Value::as_str).unwrap_or("").to_string();
            let host_arc = Arc::clone(host.inner());
            let completion = tauri::async_runtime::spawn_blocking(move || host_arc.complete_ai_json_prompt(&prompt, None))
                .await
                .map_err(|e| format!("AI worker join failure: {e}"))?;
            let reply = json!({ "requestId": request_id, "jsonText": completion });
            dispatch_web_event(&app, "helle:aiCompletion", &reply);
            Ok(reply)
        }
        other => Err(format!("Unsupported Helle IPC command: {other}")),
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let host = Arc::new(HelleRustHost::new(HelleRustHost::default_storage_dir()));
    let host_for_page = Arc::clone(&host);

    tauri::Builder::default()
        .manage(host)
        .on_page_load(move |webview, _payload| {
            let _ = webview.eval(&host_for_page.build_initialization_script());
        })
        .on_window_event(|window, event| {
            if let (WindowEvent::Focused(focused), Some(wv)) = (event, window.app_handle().get_webview_window(window.label())) {
                let state = if *focused { "active" } else { "inactive" };
                let _ = wv.eval(&format!("document.documentElement.dataset.windowActive = '{state}';"));
            }
        })
        .invoke_handler(tauri::generate_handler![helle_ipc])
        .run(tauri::generate_context!())
        .expect("error while running Helle Tauri desktop host");
}

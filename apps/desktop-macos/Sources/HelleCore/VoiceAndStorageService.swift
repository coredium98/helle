import AVFoundation
import Foundation
import Security
import Speech
import SQLite3

public struct GermanVoiceAudit: Sendable, Equatable, Codable {
    public let platform: String
    public let hasPremiumGermanVoice: Bool
    public let hasPremiumVoice: Bool
    public let activeVoiceName: String
    public let activeVoiceIdentifier: String?
    public let hasKeychainApiKey: Bool
    public let hasStoredApiCredential: Bool
    public let supportsSpeechRecognition: Bool

    public init(
        platform: String = "macos",
        hasPremiumGermanVoice: Bool,
        activeVoiceName: String,
        activeVoiceIdentifier: String?,
        hasKeychainApiKey: Bool = false,
        supportsSpeechRecognition: Bool = true
    ) {
        self.platform = platform
        self.hasPremiumGermanVoice = hasPremiumGermanVoice
        self.hasPremiumVoice = hasPremiumGermanVoice
        self.activeVoiceName = activeVoiceName
        self.activeVoiceIdentifier = activeVoiceIdentifier
        self.hasKeychainApiKey = hasKeychainApiKey
        self.hasStoredApiCredential = hasKeychainApiKey
        self.supportsSpeechRecognition = supportsSpeechRecognition
    }
}

public enum HelleHostConstants {
    public static let defaultTargetLocaleId = "de-DE"
    public static let spokenContentPrefsUrl =
        "x-apple.systempreferences:com.apple.Accessibility-Settings.extension?SpokenContent"
    public static let keychainService = "com.coredium98.helle"
    public static let keychainAiAccount = "byok_openai_api_key"
    public static let appFolderName = "Helle"
    public static let sqliteFilename = "helle-state.sqlite"
    public static let legacyJsonFilename = "learner-snapshot.json"
    public static let allowedExternalUrlPrefix = "https://github.com/coredium98/helle/"
    public static let defaultAiEndpoint = "https://api.openai.com/v1/chat/completions"
    public static let defaultAiModel = "gpt-4o-mini"
    public static let aiRequestTimeoutSeconds: TimeInterval = 8
    public static let windowInitialWidth: CGFloat = 1440
    public static let windowInitialHeight: CGFloat = 900
    public static let windowMinWidth: CGFloat = 1020
    public static let windowMinHeight: CGFloat = 660
    public static let windowAutosaveName = "HelleMainWindow"
}

public enum GermanVoiceInspector {
    public static func auditInstalledVoices(
        localePrefix: String = "de",
        localeIdentifier: String = HelleHostConstants.defaultTargetLocaleId
    ) -> GermanVoiceAudit {
        let matchingVoices = AVSpeechSynthesisVoice.speechVoices().filter {
            $0.language.lowercased().hasPrefix(localePrefix.lowercased())
        }
        let hasKey = KeychainStore.readSecret(account: HelleHostConstants.keychainAiAccount) != nil
        let sttReady = SFSpeechRecognizer(locale: Locale(identifier: localeIdentifier)) != nil

        guard let best = matchingVoices.max(by: { $0.quality.rawValue < $1.quality.rawValue }) else {
            return GermanVoiceAudit(
                hasPremiumGermanVoice: false,
                activeVoiceName: "System",
                activeVoiceIdentifier: nil,
                hasKeychainApiKey: hasKey,
                supportsSpeechRecognition: sttReady
            )
        }

        let isHighQuality = best.quality.rawValue >= AVSpeechSynthesisVoiceQuality.enhanced.rawValue
        return GermanVoiceAudit(
            hasPremiumGermanVoice: isHighQuality,
            activeVoiceName: best.name,
            activeVoiceIdentifier: best.identifier,
            hasKeychainApiKey: hasKey,
            supportsSpeechRecognition: sttReady
        )
    }
}

public struct SnapshotStore: Sendable {
    public let sqliteURL: URL
    public let legacyJsonURL: URL

    public init(directoryURL: URL? = nil) {
        let folder: URL
        if let custom = directoryURL {
            folder = custom
        } else if let appSupport = FileManager.default.urls(
            for: .applicationSupportDirectory,
            in: .userDomainMask
        ).first {
            folder = appSupport.appendingPathComponent(HelleHostConstants.appFolderName, isDirectory: true)
        } else {
            folder = FileManager.default.temporaryDirectory.appendingPathComponent(
                HelleHostConstants.appFolderName,
                isDirectory: true
            )
        }
        self.sqliteURL = folder.appendingPathComponent(HelleHostConstants.sqliteFilename)
        self.legacyJsonURL = folder.appendingPathComponent(HelleHostConstants.legacyJsonFilename)
    }

    public func loadSnapshotJSON() -> String? {
        if let fromSqlite = readFromSqlite() {
            return fromSqlite
        }
        if FileManager.default.fileExists(atPath: legacyJsonURL.path),
           let migrated = try? String(contentsOf: legacyJsonURL, encoding: .utf8) {
            try? saveSnapshotJSON(migrated)
            return migrated
        }
        return nil
    }

    public func saveSnapshotJSON(_ json: String) throws {
        let folder = sqliteURL.deletingLastPathComponent()
        try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)

        var db: OpaquePointer?
        guard sqlite3_open(sqliteURL.path, &db) == SQLITE_OK, let handle = db else {
            sqlite3_close(db)
            try json.write(to: legacyJsonURL, atomically: true, encoding: .utf8)
            return
        }
        defer { sqlite3_close(handle) }

        let createSql = """
        CREATE TABLE IF NOT EXISTS learner_snapshots (
            singleton_id INTEGER PRIMARY KEY CHECK (singleton_id = 1),
            payload_json TEXT NOT NULL,
            updated_at REAL NOT NULL
        );
        """
        sqlite3_exec(handle, createSql, nil, nil, nil)

        let upsertSql = """
        INSERT INTO learner_snapshots (singleton_id, payload_json, updated_at)
        VALUES (1, ?, ?)
        ON CONFLICT(singleton_id) DO UPDATE SET
            payload_json = excluded.payload_json,
            updated_at = excluded.updated_at;
        """
        var stmt: OpaquePointer?
        if sqlite3_prepare_v2(handle, upsertSql, -1, &stmt, nil) == SQLITE_OK {
            let transient = unsafeBitCast(-1, to: sqlite3_destructor_type.self)
            sqlite3_bind_text(stmt, 1, (json as NSString).utf8String, -1, transient)
            sqlite3_bind_double(stmt, 2, Date().timeIntervalSince1970)
            sqlite3_step(stmt)
        }
        sqlite3_finalize(stmt)
    }

    private func readFromSqlite() -> String? {
        guard FileManager.default.fileExists(atPath: sqliteURL.path) else { return nil }
        var db: OpaquePointer?
        guard sqlite3_open_v2(sqliteURL.path, &db, SQLITE_OPEN_READONLY, nil) == SQLITE_OK,
              let handle = db else {
            sqlite3_close(db)
            return nil
        }
        defer { sqlite3_close(handle) }

        let querySql = "SELECT payload_json FROM learner_snapshots WHERE singleton_id = 1 LIMIT 1;"
        var stmt: OpaquePointer?
        defer { sqlite3_finalize(stmt) }
        guard sqlite3_prepare_v2(handle, querySql, -1, &stmt, nil) == SQLITE_OK,
              sqlite3_step(stmt) == SQLITE_ROW,
              let cStr = sqlite3_column_text(stmt, 0) else {
            return nil
        }
        return String(cString: cStr)
    }
}

public enum KeychainStore {
    public static func saveSecret(account: String, value: String) -> Bool {
        guard let data = value.data(using: .utf8) else { return false }
        let query: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrService as String: HelleHostConstants.keychainService,
            kSecAttrAccount as String: account
        ]
        SecItemDelete(query as CFDictionary)
        var attributes = query
        attributes[kSecValueData as String] = data
        return SecItemAdd(attributes as CFDictionary, nil) == errSecSuccess
    }

    public static func readSecret(account: String) -> String? {
        let query: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrService as String: HelleHostConstants.keychainService,
            kSecAttrAccount as String: account,
            kSecReturnData as String: true,
            kSecMatchLimit as String: kSecMatchLimitOne
        ]
        var item: CFTypeRef?
        let status = SecItemCopyMatching(query as CFDictionary, &item)
        guard status == errSecSuccess, let data = item as? Data else {
            return nil
        }
        return String(data: data, encoding: .utf8)
    }

    @discardableResult
    public static func deleteSecret(account: String) -> Bool {
        let query: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrService as String: HelleHostConstants.keychainService,
            kSecAttrAccount as String: account
        ]
        let status = SecItemDelete(query as CFDictionary)
        return status == errSecSuccess || status == errSecItemNotFound
    }
}

public enum KeychainAiClient {
    public static func completeJsonPrompt(_ prompt: String) async -> String? {
        guard let apiKey = KeychainStore.readSecret(account: HelleHostConstants.keychainAiAccount),
              !apiKey.isEmpty,
              let url = URL(string: HelleHostConstants.defaultAiEndpoint) else {
            return nil
        }

        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.timeoutInterval = HelleHostConstants.aiRequestTimeoutSeconds
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.setValue("Bearer \(apiKey)", forHTTPHeaderField: "Authorization")

        let payload: [String: Any] = [
            "model": HelleHostConstants.defaultAiModel,
            "response_format": ["type": "json_object"],
            "messages": [
                ["role": "user", "content": prompt]
            ]
        ]
        guard let body = try? JSONSerialization.data(withJSONObject: payload) else {
            return nil
        }
        request.httpBody = body

        guard let (data, response) = try? await URLSession.shared.data(for: request),
              let http = response as? HTTPURLResponse,
              (200..<300).contains(http.statusCode),
              let root = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
              let choices = root["choices"] as? [[String: Any]],
              let message = choices.first?["message"] as? [String: Any],
              let content = message["content"] as? String else {
            return nil
        }
        return content
    }
}

@MainActor
public final class GermanSpeechRecognizer {
    private var recognizer = SFSpeechRecognizer(
        locale: Locale(identifier: HelleHostConstants.defaultTargetLocaleId)
    )
    private var audioEngine: AVAudioEngine?
    private var request: SFSpeechAudioBufferRecognitionRequest?
    private var task: SFSpeechRecognitionTask?

    public init() {}

    public func start(
        localeIdentifier: String = HelleHostConstants.defaultTargetLocaleId,
        onUpdate: @escaping @Sendable (String, Bool) -> Void,
        onError: @escaping @Sendable () -> Void
    ) {
        stop()
        self.recognizer =
            SFSpeechRecognizer(locale: Locale(identifier: localeIdentifier))
            ?? SFSpeechRecognizer(locale: Locale(identifier: String(localeIdentifier.prefix(2))))
        SFSpeechRecognizer.requestAuthorization { status in
            guard status == .authorized else {
                onError()
                return
            }
            Task { @MainActor in
                self.beginAudioTap(onUpdate: onUpdate, onError: onError)
            }
        }
    }

    private func beginAudioTap(
        onUpdate: @escaping @Sendable (String, Bool) -> Void,
        onError: @escaping @Sendable () -> Void
    ) {
        guard let recognizer, recognizer.isAvailable else {
            onError()
            return
        }

        let engine = AVAudioEngine()
        let req = SFSpeechAudioBufferRecognitionRequest()
        if recognizer.supportsOnDeviceRecognition {
            req.requiresOnDeviceRecognition = true
        }
        req.shouldReportPartialResults = true

        let inputNode = engine.inputNode
        let format = inputNode.outputFormat(forBus: 0)
        inputNode.installTap(onBus: 0, bufferSize: 1024, format: format) { buffer, _ in
            req.append(buffer)
        }

        do {
            engine.prepare()
            try engine.start()
        } catch {
            inputNode.removeTap(onBus: 0)
            onError()
            return
        }

        self.audioEngine = engine
        self.request = req
        self.task = recognizer.recognitionTask(with: req) { result, error in
            if let result {
                onUpdate(result.bestTranscription.formattedString, result.isFinal)
            } else if error != nil {
                onError()
            }
        }
    }

    public func stop() {
        audioEngine?.stop()
        audioEngine?.inputNode.removeTap(onBus: 0)
        request?.endAudio()
        task?.cancel()
        audioEngine = nil
        request = nil
        task = nil
    }
}

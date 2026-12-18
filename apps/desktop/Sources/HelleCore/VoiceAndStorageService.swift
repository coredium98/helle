import AVFoundation
import Foundation
import Security

public struct GermanVoiceAudit: Sendable, Equatable, Codable {
    public let hasPremiumGermanVoice: Bool
    public let activeVoiceName: String
    public let activeVoiceIdentifier: String?

    public init(hasPremiumGermanVoice: Bool, activeVoiceName: String, activeVoiceIdentifier: String?) {
        self.hasPremiumGermanVoice = hasPremiumGermanVoice
        self.activeVoiceName = activeVoiceName
        self.activeVoiceIdentifier = activeVoiceIdentifier
    }
}

public enum GermanVoiceInspector {
    public static func auditInstalledVoices() -> GermanVoiceAudit {
        let germanVoices = AVSpeechSynthesisVoice.speechVoices().filter {
            $0.language.lowercased().hasPrefix("de")
        }

        guard !germanVoices.isEmpty else {
            return GermanVoiceAudit(
                hasPremiumGermanVoice: false,
                activeVoiceName: "None",
                activeVoiceIdentifier: nil
            )
        }

        let sorted = germanVoices.sorted { lhs, rhs in
            lhs.quality.rawValue > rhs.quality.rawValue
        }

        let best = sorted[0]
        let isHighQuality = best.quality.rawValue >= AVSpeechSynthesisVoiceQuality.enhanced.rawValue
        return GermanVoiceAudit(
            hasPremiumGermanVoice: isHighQuality,
            activeVoiceName: best.name,
            activeVoiceIdentifier: best.identifier
        )
    }
}

public struct SnapshotStore: Sendable {
    public let fileURL: URL

    public init(directoryURL: URL? = nil) {
        if let custom = directoryURL {
            self.fileURL = custom.appendingPathComponent("learner-snapshot.json")
        } else {
            let base = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask).first!
            let folder = base.appendingPathComponent("Helle", isDirectory: true)
            self.fileURL = folder.appendingPathComponent("learner-snapshot.json")
        }
    }

    public func loadSnapshotJSON() -> String? {
        guard FileManager.default.fileExists(atPath: fileURL.path) else {
            return nil
        }
        return try? String(contentsOf: fileURL, encoding: .utf8)
    }

    public func saveSnapshotJSON(_ json: String) throws {
        let folder = fileURL.deletingLastPathComponent()
        try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        try json.write(to: fileURL, atomically: true, encoding: .utf8)
    }
}

public enum KeychainStore {
    private static let service = "dev.helle.macos"

    public static func saveSecret(account: String, value: String) -> Bool {
        guard let data = value.data(using: .utf8) else { return false }
        let query: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrService as String: service,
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
            kSecAttrService as String: service,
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
}

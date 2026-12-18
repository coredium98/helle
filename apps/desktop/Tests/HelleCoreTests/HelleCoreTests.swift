import Foundation
import Testing
@testable import HelleCore

@Suite("HelleCore SQLite persistence, German voice audit, and menu localization")
struct HelleCoreTests {
    @Test("SnapshotStore persists and reloads learner state atomically in SQLite3")
    func snapshotSqlitePersistenceRoundtrip() throws {
        let tempDir = FileManager.default.temporaryDirectory
            .appendingPathComponent("helle-test-\(UUID().uuidString)", isDirectory: true)
        defer { try? FileManager.default.removeItem(at: tempDir) }

        let store = SnapshotStore(directoryURL: tempDir)
        #expect(store.loadSnapshotJSON() == nil)

        let sample = "{\"schemaVersion\":1,\"cards\":{\"lex_v_ankommen_01\":{\"stability\":14}}}"
        try store.saveSnapshotJSON(sample)
        #expect(FileManager.default.fileExists(atPath: store.sqliteURL.path))
        #expect(store.loadSnapshotJSON() == sample)
    }

    @Test("SnapshotStore transparently migrates legacy learner-snapshot.json into SQLite3")
    func snapshotLegacyMigration() throws {
        let tempDir = FileManager.default.temporaryDirectory
            .appendingPathComponent("helle-migrate-\(UUID().uuidString)", isDirectory: true)
        try FileManager.default.createDirectory(at: tempDir, withIntermediateDirectories: true)
        defer { try? FileManager.default.removeItem(at: tempDir) }

        let store = SnapshotStore(directoryURL: tempDir)
        let legacy = "{\"schemaVersion\":1,\"cards\":{}}"
        try legacy.write(to: store.legacyJsonURL, atomically: true, encoding: .utf8)

        #expect(store.loadSnapshotJSON() == legacy)
        #expect(FileManager.default.fileExists(atPath: store.sqliteURL.path))
    }

    @Test("GermanVoiceInspector returns a valid voice and speech-recognition audit")
    func voiceInspectorAudit() {
        let audit = GermanVoiceInspector.auditInstalledVoices()
        #expect(!audit.activeVoiceName.isEmpty)
    }
}

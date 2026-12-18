import Foundation
import Testing
@testable import HelleCore

@Suite("HelleCore persistence and German voice inspection")
struct HelleCoreTests {
    @Test("SnapshotStore persists and reloads learner state atomically")
    func snapshotPersistenceRoundtrip() throws {
        let tempDir = FileManager.default.temporaryDirectory
            .appendingPathComponent("helle-test-\(UUID().uuidString)", isDirectory: true)
        defer { try? FileManager.default.removeItem(at: tempDir) }

        let store = SnapshotStore(directoryURL: tempDir)
        #expect(store.loadSnapshotJSON() == nil)

        let sample = "{\"schemaVersion\":1,\"cards\":{}}"
        try store.saveSnapshotJSON(sample)
        #expect(store.loadSnapshotJSON() == sample)
    }

    @Test("GermanVoiceInspector returns a valid voice audit struct")
    func voiceInspectorAudit() {
        let audit = GermanVoiceInspector.auditInstalledVoices()
        #expect(!audit.activeVoiceName.isEmpty)
    }
}

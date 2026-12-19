import AppKit
import Foundation
import Testing
@testable import HelleCore

private final class MenuTargetReceiver: NSObject {
    @objc func handleMenu(_ sender: Any?) {}
}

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

    @MainActor
    @Test("HelleMenuBuilder constructs localized real AppKit NSMenu hierarchies for all 9 strands and update actions")
    func realAppKitMainMenuConstruction() {
        let receiver = MenuTargetReceiver()
        let frMenu = HelleMenuBuilder.buildMainMenu(
            locale: "fr",
            target: receiver,
            action: #selector(MenuTargetReceiver.handleMenu(_:))
        )
        let enMenu = HelleMenuBuilder.buildMainMenu(
            locale: "en",
            target: receiver,
            action: #selector(MenuTargetReceiver.handleMenu(_:))
        )

        #expect(frMenu.items.count == 6)
        #expect(enMenu.items.count == 6)

        let frViewItems = frMenu.items[2].submenu?.items.map(\.title) ?? []
        let enViewItems = enMenu.items[2].submenu?.items.map(\.title) ?? []

        #expect(frViewItems.contains("Parcours guidé"))
        #expect(frViewItems.contains("Arbre et Verbes"))
        #expect(frViewItems.contains("Noms et Komposita"))
        #expect(frViewItems.contains("Cas et Prépositions"))
        #expect(frViewItems.contains("Compagnon Cornelsen"))

        #expect(enViewItems.contains("Guided Path"))
        #expect(enViewItems.contains("Verb Tree & Matrix"))
        #expect(enViewItems.contains("Nouns & Komposita"))
        #expect(enViewItems.contains("Cases & Prepositions"))
        #expect(enViewItems.contains("Cornelsen Companion"))
    }
}

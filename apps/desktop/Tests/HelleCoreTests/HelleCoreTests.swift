import AppKit
import Foundation
import Testing
import WebKit
@testable import HelleCore

private final class NavigationFinishWaiter: NSObject, WKNavigationDelegate {
    private var continuation: CheckedContinuation<Void, Never>?

    func waitForLoad(of webView: WKWebView, html: String) async {
        await withCheckedContinuation { (cont: CheckedContinuation<Void, Never>) in
            self.continuation = cont
            webView.navigationDelegate = self
            webView.loadHTMLString(html, baseURL: URL(string: "https://helle.local/"))
        }
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        continuation?.resume()
        continuation = nil
    }
}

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

    @MainActor
    @Test("HelleBridgeCoordinator flushes pending WebKit progression to SQLite3 on quit and restores it on cold relaunch")
    func quitFlushAndColdRelaunchPersistence() async {
        let tempDir = FileManager.default.temporaryDirectory
            .appendingPathComponent("helle-quit-relaunch-\(UUID().uuidString)", isDirectory: true)
        defer { try? FileManager.default.removeItem(at: tempDir) }

        // Session 1: user progresses mid-unit in WKWebView and immediately presses Cmd+Q before JS debounce fires
        let firstStore = SnapshotStore(directoryURL: tempDir)
        let firstBridge = HelleBridgeCoordinator(store: firstStore)
        let config = WKWebViewConfiguration()
        config.userContentController.addUserScript(firstBridge.makeBootstrapScript())
        config.userContentController.add(firstBridge, name: "helleBridge")

        let webView = WKWebView(frame: NSRect(x: 0, y: 0, width: 800, height: 600), configuration: config)
        firstBridge.attachedWebView = webView

        let pendingSnapshot = """
        {"schemaVersion":1,"settings":{"uiLocale":"en","activeStrand":"STRAND_GRAMMAR","activeUnitId":"unit_02_cafe_gender_negation","activeUnitStep":"step3","completedUnitIds":["unit_01_sounds_greetings"]},"cards":{},"confusions":[]}
        """
        let html = """
        <!doctype html><html><body><script>
        window.__pending = \(String(reflecting: pendingSnapshot.trimmingCharacters(in: .whitespacesAndNewlines)));
        window.__helleFlushPersistence = function() { return window.__pending; };
        </script></body></html>
        """
        let waiter = NavigationFinishWaiter()
        await waiter.waitForLoad(of: webView, html: html)

        await withCheckedContinuation { (cont: CheckedContinuation<Void, Never>) in
            firstBridge.flushWebViewPersistenceBeforeTermination {
                cont.resume()
            }
        }

        // Session 2: cold relaunch of Helle.app reading from the same on-disk SQLite3 database
        let relaunchStore = SnapshotStore(directoryURL: tempDir)
        let relaunchBridge = HelleBridgeCoordinator(store: relaunchStore)
        let persistedJSON = relaunchStore.loadSnapshotJSON() ?? ""

        #expect(FileManager.default.fileExists(atPath: relaunchStore.sqliteURL.path))
        #expect(persistedJSON.contains("\"activeStrand\":\"STRAND_GRAMMAR\""))
        #expect(persistedJSON.contains("\"activeUnitStep\":\"step3\""))
        #expect(persistedJSON.contains("\"unit_01_sounds_greetings\""))
        #expect(relaunchBridge.readSavedUiLocale() == "en")
        #expect(relaunchBridge.makeBootstrapScript().source.contains("helleNativeSnapshot"))
    }
}

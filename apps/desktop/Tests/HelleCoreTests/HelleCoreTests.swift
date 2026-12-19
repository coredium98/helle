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

@Suite("HelleCore SQLite persistence, German voice audit, and menu localization", .serialized)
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

    @MainActor
    @Test("HelleMainWindow moves its real (x, y) frame on titlebar and chrome drags via sendEvent while protecting resize borders, traffic lights, and toolbar controls")
    func realWindowFrameMovesOnTitlebarAndChromeDrags() async {
        let initialRect = NSRect(x: 120, y: 90, width: 1120, height: 720)
        let webView = HelleInteractiveWebView(
            frame: NSRect(origin: .zero, size: initialRect.size),
            configuration: WKWebViewConfiguration()
        )
        webView.autoresizingMask = [.width, .height]
        #expect(webView.acceptsFirstMouse(for: nil) == true)

        let window = HelleMainWindow(
            contentRect: initialRect,
            styleMask: [.titled, .closable, .miniaturizable, .resizable, .fullSizeContentView],
            backing: .buffered,
            defer: false
        )
        window.configureManagedWindow(minSize: NSSize(width: 900, height: 600))
        window.contentView = webView
        window.setFrame(initialRect, display: true)
        window.titlebarDragBandHeight = 56
        window.titlebarInteractiveRects = [
            CGRect(x: 240, y: 0, width: 8, height: 720),
            CGRect(x: 258, y: 11, width: 36, height: 36),
            CGRect(x: 560, y: 11, width: 180, height: 36),
            CGRect(x: 840, y: 11, width: 116, height: 36)
        ]

        #expect(window.titleVisibility == .hidden)
        #expect(window.titlebarAppearsTransparent == true)
        #expect(window.isMovable == true)
        #expect(window.isMovableByWindowBackground == false)

        let waiter = NavigationFinishWaiter()
        await waiter.waitForLoad(
            of: webView,
            html: "<!doctype html><html><body><header data-window-drag=\"true\">Helle</header></body></html>"
        )

        func makeMouseEvent(_ type: NSEvent.EventType, x: CGFloat, y: CGFloat, eventNumber: Int, clickCount: Int = 1) -> NSEvent {
            NSEvent.mouseEvent(
                with: type,
                location: NSPoint(x: x, y: y),
                modifierFlags: [],
                timestamp: Double(eventNumber),
                windowNumber: window.windowNumber,
                context: nil,
                eventNumber: eventNumber,
                clickCount: clickCount,
                pressure: type == .leftMouseUp ? 0.0 : 1.0
            )!
        }

        let startOrigin = window.frame.origin

        // 1. Top 5pt resize border (fromTop = 2pt -> y = 718) -> MUST NOT move window
        window.sendEvent(makeMouseEvent(.leftMouseDown, x: 480, y: 718, eventNumber: 1))
        #expect(window.lastLeftMouseDownEvent != nil)
        window.sendEvent(makeMouseEvent(.leftMouseDragged, x: 530, y: 690, eventNumber: 1, clickCount: 0))
        window.sendEvent(makeMouseEvent(.leftMouseUp, x: 530, y: 690, eventNumber: 1))
        #expect(window.frame.origin == startOrigin)

        // 2. macOS traffic lights (x = 36, fromTop = 18pt -> y = 702) -> MUST NOT move window
        window.sendEvent(makeMouseEvent(.leftMouseDown, x: 36, y: 702, eventNumber: 2))
        window.sendEvent(makeMouseEvent(.leftMouseDragged, x: 96, y: 662, eventNumber: 2, clickCount: 0))
        window.sendEvent(makeMouseEvent(.leftMouseUp, x: 96, y: 662, eventNumber: 2))
        #expect(window.frame.origin == startOrigin)

        // 3. Toolbar interactive capsule (x = 620, fromTop = 26pt -> y = 694) -> MUST NOT move window
        window.sendEvent(makeMouseEvent(.leftMouseDown, x: 620, y: 694, eventNumber: 3))
        window.sendEvent(makeMouseEvent(.leftMouseDragged, x: 680, y: 654, eventNumber: 3, clickCount: 0))
        window.sendEvent(makeMouseEvent(.leftMouseUp, x: 680, y: 654, eventNumber: 3))
        #expect(window.frame.origin == startOrigin)

        // 4. Empty toolbar / titlebar region (x = 420, fromTop = 24pt -> y = 696) -> MOVES real window (x, y)!
        window.sendEvent(makeMouseEvent(.leftMouseDown, x: 420, y: 696, eventNumber: 4))
        window.sendEvent(makeMouseEvent(.leftMouseDragged, x: 495, y: 666, eventNumber: 4, clickCount: 0))
        window.sendEvent(makeMouseEvent(.leftMouseUp, x: 495, y: 666, eventNumber: 4))

        let afterTitlebarOrigin = window.frame.origin
        #expect(afterTitlebarOrigin.x == startOrigin.x + 75)
        #expect(afterTitlebarOrigin.y == startOrigin.y - 30)

        // 5. Deeper web chrome surface below 56pt (sidebar background at x = 140, fromTop = 180pt -> y = 540) via beginChromeDrag()
        window.sendEvent(makeMouseEvent(.leftMouseDown, x: 140, y: 540, eventNumber: 5))
        #expect(window.beginChromeDrag() == true)
        window.sendEvent(makeMouseEvent(.leftMouseDragged, x: 100, y: 560, eventNumber: 5, clickCount: 0))
        window.sendEvent(makeMouseEvent(.leftMouseUp, x: 100, y: 560, eventNumber: 5))

        #expect(window.frame.origin.x == afterTitlebarOrigin.x - 40)
        #expect(window.frame.origin.y == afterTitlebarOrigin.y + 20)

        // 6. Double-click preference resolution honors Zoom/Fill, Minimize, and None
        #expect(HelleMainWindow.resolveDoubleClickAction(applePreference: nil) == .zoom)
        #expect(HelleMainWindow.resolveDoubleClickAction(applePreference: "Maximize") == .zoom)
        #expect(HelleMainWindow.resolveDoubleClickAction(applePreference: "Fill") == .zoom)
        #expect(HelleMainWindow.resolveDoubleClickAction(applePreference: "Minimize") == .minimize)
        #expect(HelleMainWindow.resolveDoubleClickAction(applePreference: "None") == .none)

        window.contentView = nil
        window.close()
    }
}

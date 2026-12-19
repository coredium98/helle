import AppKit
import Foundation
import HelleCore
import WebKit

private enum WindowGeometry {
    static let initialRect = NSRect(
        x: 0,
        y: 0,
        width: HelleHostConstants.windowInitialWidth,
        height: HelleHostConstants.windowInitialHeight
    )
    static let minimumSize = NSSize(
        width: HelleHostConstants.windowMinWidth,
        height: HelleHostConstants.windowMinHeight
    )
    static let autosaveName = HelleHostConstants.windowAutosaveName
}

@MainActor
final class HelleAppDelegate: NSObject, NSApplicationDelegate, NSWindowDelegate {
    private var window: NSWindow?
    private var webView: WKWebView?
    private let bridge = HelleBridgeCoordinator()
    private var activeLocale = "fr"
    private var allowImmediateWindowClose = false

    func applicationDidFinishLaunching(_ notification: Notification) {
        activeLocale = bridge.readSavedUiLocale()
        rebuildMenuBar(locale: activeLocale)

        let contentController = WKUserContentController()
        contentController.addUserScript(bridge.makeBootstrapScript())
        contentController.add(bridge, name: "helleBridge")

        let config = WKWebViewConfiguration()
        config.userContentController = contentController
        if let webRoot = resolveWebDirectory() {
            config.setURLSchemeHandler(HelleAssetSchemeHandler(rootDirectory: webRoot), forURLScheme: "helle")
        }

        let createdWebView = HelleInteractiveWebView(frame: WindowGeometry.initialRect, configuration: config)
        createdWebView.autoresizingMask = [.width, .height]
        createdWebView.setValue(false, forKey: "drawsBackground")

        let createdWindow = HelleMainWindow(
            contentRect: WindowGeometry.initialRect,
            styleMask: [.titled, .closable, .miniaturizable, .resizable, .fullSizeContentView],
            backing: .buffered,
            defer: false
        )
        createdWindow.title = "Helle"
        createdWindow.delegate = self
        createdWindow.contentView = createdWebView
        createdWindow.configureManagedWindow(
            minSize: WindowGeometry.minimumSize,
            autosaveName: WindowGeometry.autosaveName
        )
        createdWindow.makeKeyAndOrderFront(nil)

        self.webView = createdWebView
        self.window = createdWindow
        bridge.attachedWindow = createdWindow
        bridge.attachedWebView = createdWebView
        bridge.onLocaleChanged = { [weak self] nextLocale in
            guard let self, nextLocale != self.activeLocale else { return }
            self.activeLocale = nextLocale
            self.rebuildMenuBar(locale: nextLocale)
        }

        loadFrontend(in: createdWebView)
        NSApp.activate(ignoringOtherApps: true)
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool {
        true
    }

    func windowShouldClose(_ sender: NSWindow) -> Bool {
        if allowImmediateWindowClose { return true }
        bridge.flushWebViewPersistenceBeforeTermination { [weak self, weak sender] in
            self?.allowImmediateWindowClose = true
            sender?.close()
        }
        return false
    }

    func applicationShouldTerminate(_ sender: NSApplication) -> NSApplication.TerminateReply {
        bridge.flushWebViewPersistenceBeforeTermination {
            sender.reply(toApplicationShouldTerminate: true)
        }
        return .terminateLater
    }

    func windowDidBecomeKey(_ notification: Notification) {
        bridge.syncDocumentDataset(key: "windowActive", value: "true")
    }

    func windowDidResignKey(_ notification: Notification) {
        bridge.syncDocumentDataset(key: "windowActive", value: "false")
    }

    func windowDidEnterFullScreen(_ notification: Notification) {
        bridge.syncDocumentDataset(key: "fullscreen", value: "true")
    }

    func windowDidExitFullScreen(_ notification: Notification) {
        bridge.syncDocumentDataset(key: "fullscreen", value: "false")
    }

    private func rebuildMenuBar(locale: String) {
        NSApp.mainMenu = HelleMenuBuilder.buildMainMenu(
            locale: locale,
            target: self,
            action: #selector(handleMenuCommand(_:))
        )
    }

    @objc private func handleMenuCommand(_ sender: NSMenuItem) {
        guard let cmd = sender.representedObject as? String else { return }
        bridge.dispatchMenuCommand(cmd)
    }

    private func resolveWebDirectory() -> URL? {
        if let resURL = Bundle.main.resourceURL {
            let bundled = resURL.appendingPathComponent("web", isDirectory: true)
            if FileManager.default.fileExists(atPath: bundled.appendingPathComponent("index.html").path) {
                return bundled
            }
        }
        let cwdWeb = URL(fileURLWithPath: FileManager.default.currentDirectoryPath)
            .appendingPathComponent("apps/web/dist", isDirectory: true)
        if FileManager.default.fileExists(atPath: cwdWeb.appendingPathComponent("index.html").path) {
            return cwdWeb
        }
        return nil
    }

    private func loadFrontend(in targetWebView: WKWebView) {
        if let devURLString = ProcessInfo.processInfo.environment["HELLE_DEV_URL"],
           let devURL = URL(string: devURLString) {
            targetWebView.load(URLRequest(url: devURL))
            return
        }
        if let url = URL(string: "helle://app/index.html") {
            targetWebView.load(URLRequest(url: url))
        }
    }
}

@main
struct HelleMain {
    static func main() {
        let app = NSApplication.shared
        app.setActivationPolicy(.regular)
        let delegate = HelleAppDelegate()
        app.delegate = delegate
        app.run()
    }
}

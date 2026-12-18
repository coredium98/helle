import AppKit
import AVFoundation
import Foundation
import HelleCore
import UniformTypeIdentifiers
import WebKit

/// Serves bundled Vite ES modules over `helle://app/...` so `WKWebView` loads `<script type="module">` cleanly without `file://` CORS errors or open TCP ports.
final class HelleAssetSchemeHandler: NSObject, WKURLSchemeHandler {
    private let rootDirectory: URL

    init(rootDirectory: URL) {
        self.rootDirectory = rootDirectory.standardizedFileURL
        super.init()
    }

    func webView(_ webView: WKWebView, start urlSchemeTask: any WKURLSchemeTask) {
        guard let requestURL = urlSchemeTask.request.url else {
            urlSchemeTask.didFailWithError(URLError(.badURL))
            return
        }

        var relativePath = requestURL.path
        if relativePath.isEmpty || relativePath == "/" {
            relativePath = "/index.html"
        }
        let trimmed = relativePath.trimmingCharacters(in: CharacterSet(charactersIn: "/"))
        let candidateURL = rootDirectory.appendingPathComponent(trimmed).standardizedFileURL

        guard candidateURL.path.hasPrefix(rootDirectory.path),
              let data = try? Data(contentsOf: candidateURL) else {
            urlSchemeTask.didFailWithError(URLError(.fileDoesNotExist))
            return
        }

        let response = URLResponse(
            url: requestURL,
            mimeType: Self.mimeType(forExtension: candidateURL.pathExtension),
            expectedContentLength: data.count,
            textEncodingName: "utf-8"
        )
        urlSchemeTask.didReceive(response)
        urlSchemeTask.didReceive(data)
        urlSchemeTask.didFinish()
    }

    func webView(_ webView: WKWebView, stop urlSchemeTask: any WKURLSchemeTask) {}

    private static func mimeType(forExtension ext: String) -> String {
        switch ext.lowercased() {
        case "html": return "text/html"
        case "js", "mjs": return "text/javascript"
        case "css": return "text/css"
        case "json": return "application/json"
        case "svg": return "image/svg+xml"
        case "png": return "image/png"
        case "woff2": return "font/woff2"
        default:
            if let utType = UTType(filenameExtension: ext), let mime = utType.preferredMIMEType {
                return mime
            }
            return "application/octet-stream"
        }
    }
}

/// Native AppKit drag strip over the top-left traffic-light header zone so window dragging and double-click zoom work at 120Hz without intercepting toolbar capsule clicks.
@MainActor
final class TitlebarDragView: NSView {
    override func mouseDown(with event: NSEvent) {
        if event.clickCount == 2 {
            window?.performZoom(nil)
            return
        }
        window?.performDrag(with: event)
    }
}

@MainActor
final class HelleBridgeCoordinator: NSObject, WKScriptMessageHandler {
    private let synthesizer = AVSpeechSynthesizer()
    private let store = SnapshotStore()
    private let voiceAudit = GermanVoiceInspector.auditInstalledVoices()

    func makeBootstrapScript() -> WKUserScript {
        let encoder = JSONEncoder()
        let statusData = (try? encoder.encode(voiceAudit)) ?? Data("{}".utf8)
        let statusJSON = String(decoding: statusData, as: UTF8.self)

        var js = "window.helleNativeStatus = \(statusJSON);"
        if let saved = store.loadSnapshotJSON(),
           let encodedString = try? JSONEncoder().encode(saved),
           let literal = String(data: encodedString, encoding: .utf8) {
            js += "window.helleNativeSnapshot = \(literal);"
        }

        return WKUserScript(source: js, injectionTime: .atDocumentStart, forMainFrameOnly: true)
    }

    func userContentController(
        _ userContentController: WKUserContentController,
        didReceive message: WKScriptMessage
    ) {
        guard let body = message.body as? [String: Any],
              let action = body["action"] as? String else {
            return
        }

        switch action {
        case "persistSnapshot":
            if let payload = body["payload"] as? String {
                try? store.saveSnapshotJSON(payload)
            }
        case "openVoiceSettings":
            if let url = URL(string: "x-apple.systempreferences:com.apple.Accessibility-Settings.extension?SpokenContent") {
                NSWorkspace.shared.open(url)
            }
        case "speakGerman":
            guard let payload = body["payload"] as? [String: Any],
                  let text = payload["text"] as? String else {
                return
            }
            let rate = (payload["rate"] as? Double) ?? 1.0
            speak(text: text, rateMultiplier: Float(rate))
        default:
            break
        }
    }

    private func speak(text: String, rateMultiplier: Float) {
        if synthesizer.isSpeaking {
            synthesizer.stopSpeaking(at: .immediate)
        }
        let utterance = AVSpeechUtterance(string: text)
        if let id = voiceAudit.activeVoiceIdentifier,
           let voice = AVSpeechSynthesisVoice(identifier: id) {
            utterance.voice = voice
        } else {
            utterance.voice = AVSpeechSynthesisVoice(language: "de-DE")
        }
        utterance.rate = AVSpeechUtteranceDefaultSpeechRate * max(0.65, min(rateMultiplier, 1.25))
        synthesizer.speak(utterance)
    }
}

@MainActor
final class HelleAppDelegate: NSObject, NSApplicationDelegate {
    private var window: NSWindow!
    private var webView: WKWebView!
    private let bridge = HelleBridgeCoordinator()

    func applicationDidFinishLaunching(_ notification: Notification) {
        buildMenuBar()

        let contentController = WKUserContentController()
        contentController.addUserScript(bridge.makeBootstrapScript())
        contentController.add(bridge, name: "helleBridge")

        let config = WKWebViewConfiguration()
        config.userContentController = contentController
        if let webRoot = resolveWebDirectory() {
            config.setURLSchemeHandler(HelleAssetSchemeHandler(rootDirectory: webRoot), forURLScheme: "helle")
        }

        let container = NSView(frame: NSRect(x: 0, y: 0, width: 1420, height: 880))
        container.autoresizingMask = [.width, .height]

        webView = WKWebView(frame: container.bounds, configuration: config)
        webView.autoresizingMask = [.width, .height]
        webView.setValue(false, forKey: "drawsBackground")
        container.addSubview(webView)

        let dragStrip = TitlebarDragView(frame: NSRect(x: 0, y: 880 - 30, width: 240, height: 30))
        dragStrip.autoresizingMask = [.minYMargin]
        container.addSubview(dragStrip)

        window = NSWindow(
            contentRect: NSRect(x: 0, y: 0, width: 1420, height: 880),
            styleMask: [.titled, .closable, .miniaturizable, .resizable, .fullSizeContentView],
            backing: .buffered,
            defer: false
        )
        window.title = "Helle"
        window.titleVisibility = .hidden
        window.titlebarAppearsTransparent = true
        window.minSize = NSSize(width: 1020, height: 660)
        window.setFrameAutosaveName("HelleMainWindow")
        window.contentView = container
        window.center()
        window.makeKeyAndOrderFront(nil)

        loadFrontend()
        NSApp.activate(ignoringOtherApps: true)
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool {
        true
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

    private func loadFrontend() {
        if let devURLString = ProcessInfo.processInfo.environment["HELLE_DEV_URL"],
           let devURL = URL(string: devURLString) {
            webView.load(URLRequest(url: devURL))
            return
        }
        if let url = URL(string: "helle://app/index.html") {
            webView.load(URLRequest(url: url))
        }
    }

    @objc private func sendWebCommand(_ sender: NSMenuItem) {
        guard let cmd = sender.representedObject as? String else { return }
        let js = "window.dispatchEvent(new CustomEvent('helle:command', { detail: '\(cmd)' }));"
        webView.evaluateJavaScript(js, completionHandler: nil)
    }

    private func makeCommandItem(title: String, key: String, modifiers: NSEvent.ModifierFlags = [.command], command: String) -> NSMenuItem {
        let item = NSMenuItem(title: title, action: #selector(sendWebCommand(_:)), keyEquivalent: key)
        item.keyEquivalentModifierMask = modifiers
        item.representedObject = command
        item.target = self
        return item
    }

    private func buildMenuBar() {
        let mainMenu = NSMenu()

        let appMenuItem = NSMenuItem()
        let appMenu = NSMenu()
        appMenu.addItem(withTitle: "About Helle", action: #selector(NSApplication.orderFrontStandardAboutPanel(_:)), keyEquivalent: "")
        appMenu.addItem(.separator())
        appMenu.addItem(makeCommandItem(title: "Settings...", key: ",", command: "openSettings"))
        appMenu.addItem(makeCommandItem(title: "Export Progress CSV...", key: "e", modifiers: [.command, .shift], command: "exportCsv"))
        appMenu.addItem(.separator())
        appMenu.addItem(withTitle: "Quit Helle", action: #selector(NSApplication.terminate(_:)), keyEquivalent: "q")
        appMenuItem.submenu = appMenu
        mainMenu.addItem(appMenuItem)

        let editMenuItem = NSMenuItem()
        let editMenu = NSMenu(title: "Edit")
        editMenu.addItem(withTitle: "Cut", action: #selector(NSText.cut(_:)), keyEquivalent: "x")
        editMenu.addItem(withTitle: "Copy", action: #selector(NSText.copy(_:)), keyEquivalent: "c")
        editMenu.addItem(withTitle: "Paste", action: #selector(NSText.paste(_:)), keyEquivalent: "v")
        editMenu.addItem(withTitle: "Select All", action: #selector(NSText.selectAll(_:)), keyEquivalent: "a")
        editMenuItem.submenu = editMenu
        mainMenu.addItem(editMenuItem)

        let viewMenuItem = NSMenuItem()
        let viewMenu = NSMenu(title: "View")
        viewMenu.addItem(makeCommandItem(title: "Word Workshop", key: "1", command: "strand1"))
        viewMenu.addItem(makeCommandItem(title: "Berlin Situations", key: "2", command: "strand2"))
        viewMenu.addItem(makeCommandItem(title: "Active Practice", key: "3", command: "strand3"))
        viewMenu.addItem(makeCommandItem(title: "Fluency and Voice", key: "4", command: "strand4"))
        viewMenu.addItem(.separator())
        viewMenu.addItem(makeCommandItem(title: "Quick Jump...", key: "k", command: "openSearch"))
        viewMenu.addItem(makeCommandItem(title: "Toggle Sidebar", key: "s", modifiers: [.command, .control], command: "toggleSidebar"))
        viewMenu.addItem(makeCommandItem(title: "Toggle Inspector", key: "i", modifiers: [.command, .option], command: "toggleInspector"))
        viewMenuItem.submenu = viewMenu
        mainMenu.addItem(viewMenuItem)

        NSApp.mainMenu = mainMenu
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

import AppKit
import AVFoundation
import Foundation
import UniformTypeIdentifiers
import WebKit

/// WKWebView subclass enabling first-click activation on unfocused macOS windows (Finder / Safari behavior).
public final class HelleInteractiveWebView: WKWebView {
    override public func acceptsFirstMouse(for event: NSEvent?) -> Bool {
        true
    }
}

/// Primary macOS window that intercepts synchronous `.leftMouseDown` events on empty titlebar/toolbar regions
/// before WebKit's out-of-process subviews swallow them, delegating directly to AppKit's Window Server drag
/// and respecting the user's macOS System Settings double-click preference (`AppleActionOnDoubleClick`).
public final class HelleMainWindow: NSWindow {
    public var titlebarDragBandHeight: CGFloat = 52
    public var titlebarInteractiveRects: [CGRect] = []

    public func shouldInterceptTitlebarMouseDown(locationInWindow: NSPoint) -> Bool {
        if styleMask.contains(.fullScreen) {
            return false
        }

        let referenceSize = contentView?.bounds.size ?? frame.size
        let width = referenceSize.width
        let height = referenceSize.height
        guard width > 40, height > 40 else { return false }

        let x = locationInWindow.x
        let topY = height - locationInWindow.y

        // Preserve outer 5pt resize borders so native top/left/right window edge resizing always works
        if topY <= 5 || x <= 5 || x >= width - 5 {
            return false
        }

        if topY > titlebarDragBandHeight {
            return false
        }

        // Never intercept native macOS Close / Minimize / Zoom traffic-light buttons
        for kind: NSWindow.ButtonType in [.closeButton, .miniaturizeButton, .zoomButton] {
            if let btn = standardWindowButton(kind), let superv = btn.superview {
                let rectInWindow = superv.convert(btn.frame, to: nil).insetBy(dx: -4, dy: -4)
                if rectInWindow.contains(locationInWindow) {
                    return false
                }
            }
        }
        if x < 76 && topY < 36 {
            return false
        }

        let topPoint = CGPoint(x: x, y: topY)
        for rect in titlebarInteractiveRects {
            if rect.insetBy(dx: -2, dy: -2).contains(topPoint) {
                return false
            }
        }

        return true
    }

    public func performTitlebarDoubleClickAction() {
        let action = UserDefaults.standard.string(forKey: "AppleActionOnDoubleClick") ?? "Maximize"
        if action == "None" {
            return
        }
        if action == "Minimize" {
            performMiniaturize(nil)
            return
        }
        performZoom(nil)
    }

    override public func sendEvent(_ event: NSEvent) {
        if event.type == .leftMouseDown,
           shouldInterceptTitlebarMouseDown(locationInWindow: event.locationInWindow) {
            if event.clickCount >= 2 {
                performTitlebarDoubleClickAction()
                return
            }
            performDrag(with: event)
            return
        }
        super.sendEvent(event)
    }
}

/// Serves bundled Vite ES modules over `helle://app/...` without `file://` CORS failures or open TCP ports.
public final class HelleAssetSchemeHandler: NSObject, WKURLSchemeHandler {
    private let rootDirectory: URL

    public init(rootDirectory: URL) {
        self.rootDirectory = rootDirectory.standardizedFileURL
        super.init()
    }

    public func webView(_ webView: WKWebView, start urlSchemeTask: any WKURLSchemeTask) {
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

    public func webView(_ webView: WKWebView, stop urlSchemeTask: any WKURLSchemeTask) {}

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

@MainActor
public final class HelleBridgeCoordinator: NSObject, WKScriptMessageHandler, AVSpeechSynthesizerDelegate {
    private let synthesizer = AVSpeechSynthesizer()
    private let speechRecognizer = GermanSpeechRecognizer()
    private let store: SnapshotStore
    private let persistenceQueue = DispatchQueue(
        label: "com.coredium98.helle.sqlite-persistence",
        qos: .userInitiated
    )
    private let voiceAudit = GermanVoiceInspector.auditInstalledVoices()
    public weak var attachedWindow: NSWindow?
    public weak var attachedWebView: WKWebView?
    public var onLocaleChanged: ((String) -> Void)?

    public init(store: SnapshotStore = SnapshotStore()) {
        self.store = store
        super.init()
        synthesizer.delegate = self
    }

    public func readSavedUiLocale() -> String {
        guard let raw = store.loadSnapshotJSON(),
              let data = raw.data(using: .utf8),
              let root = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
              let settings = root["settings"] as? [String: Any],
              let locale = settings["uiLocale"] as? String,
              locale == "en" || locale == "fr" else {
            return "fr"
        }
        return locale
    }

    public nonisolated func persistAndDrainSynchronously(_ latestJSON: String? = nil) {
        let storeCopy = store
        persistenceQueue.sync {
            if let latestJSON, !latestJSON.isEmpty {
                try? storeCopy.saveSnapshotJSON(latestJSON)
            }
        }
    }

    public func flushWebViewPersistenceBeforeTermination(
        completion: @escaping @MainActor () -> Void
    ) {
        guard let webView = attachedWebView else {
            persistAndDrainSynchronously()
            completion()
            return
        }

        var finished = false
        let finishOnce: @MainActor (String?) -> Void = { [weak self] flushedJSON in
            guard !finished else { return }
            finished = true
            self?.persistAndDrainSynchronously(flushedJSON)
            completion()
        }

        let timeoutTask = Task { @MainActor in
            try? await Task.sleep(nanoseconds: 200_000_000)
            finishOnce(nil)
        }

        let script = """
        typeof window.__helleFlushPersistence === 'function' ? window.__helleFlushPersistence() : null
        """
        webView.evaluateJavaScript(script) { result, _ in
            let flushed = result as? String
            Task { @MainActor in
                timeoutTask.cancel()
                finishOnce(flushed)
            }
        }
    }

    public func makeBootstrapScript() -> WKUserScript {
        let encoder = JSONEncoder()
        let statusData = (try? encoder.encode(voiceAudit)) ?? Data("{}".utf8)
        let statusJSON = String(decoding: statusData, as: UTF8.self)

        var js = "window.helleNativeStatus = \(statusJSON);"
        if let saved = store.loadSnapshotJSON(),
           let encodedString = try? encoder.encode(saved),
           let literal = String(data: encodedString, encoding: .utf8) {
            js += "window.helleNativeSnapshot = \(literal);"
        }

        return WKUserScript(source: js, injectionTime: .atDocumentStart, forMainFrameOnly: true)
    }

    public func dispatchWebEvent(name: String, detailJSON: String) {
        let js = "window.dispatchEvent(new CustomEvent('\(name)', { detail: \(detailJSON) }));"
        attachedWebView?.evaluateJavaScript(js, completionHandler: nil)
    }

    public func dispatchMenuCommand(_ command: String) {
        guard let encoded = try? JSONEncoder().encode(command),
              let literal = String(data: encoded, encoding: .utf8) else {
            return
        }
        dispatchWebEvent(name: "helle:command", detailJSON: literal)
    }

    public func userContentController(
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
                let storeCopy = store
                persistenceQueue.async {
                    try? storeCopy.saveSnapshotJSON(payload)
                }
            }
        case "openVoiceSettings":
            if let url = URL(string: HelleHostConstants.spokenContentPrefsUrl) {
                NSWorkspace.shared.open(url)
            }
        case "openExternalUrl":
            if let payload = body["payload"] as? [String: Any],
               let raw = payload["url"] as? String,
               raw.hasPrefix("https://github.com/coredium98/helle/"),
               let url = URL(string: raw) {
                NSWorkspace.shared.open(url)
            }
        case "speakGerman":
            guard let payload = body["payload"] as? [String: Any],
                  let text = payload["text"] as? String else {
                return
            }
            let rate = (payload["rate"] as? Double) ?? 1.0
            speak(text: text, rateMultiplier: Float(rate))
        case "stopSpeaking":
            if synthesizer.isSpeaking {
                synthesizer.stopSpeaking(at: .immediate)
            }
        case "startSpeechRecognition":
            speechRecognizer.start(
                onUpdate: { [weak self] transcript, isFinal in
                    Task { @MainActor in
                        guard let self,
                              let data = try? JSONSerialization.data(withJSONObject: [
                                  "transcript": transcript,
                                  "isFinal": isFinal
                              ]),
                              let json = String(data: data, encoding: .utf8) else { return }
                        self.dispatchWebEvent(name: "helle:speechResult", detailJSON: json)
                    }
                },
                onError: { [weak self] in
                    Task { @MainActor in
                        self?.dispatchWebEvent(name: "helle:speechResult", detailJSON: "{\"error\":true}")
                    }
                }
            )
        case "stopSpeechRecognition":
            speechRecognizer.stop()
        case "saveKeychainKey":
            if let payload = body["payload"] as? [String: Any],
               let apiKey = payload["apiKey"] as? String {
                _ = KeychainStore.saveSecret(account: HelleHostConstants.keychainAiAccount, value: apiKey)
            }
        case "clearKeychainKey":
            KeychainStore.deleteSecret(account: HelleHostConstants.keychainAiAccount)
        case "generateKeychainCompletion":
            guard let payload = body["payload"] as? [String: Any],
                  let requestId = payload["requestId"] as? String,
                  let prompt = payload["prompt"] as? String else {
                return
            }
            Task { @MainActor [weak self] in
                let result = await KeychainAiClient.completeJsonPrompt(prompt)
                var reply: [String: Any] = ["requestId": requestId]
                reply["jsonText"] = result ?? NSNull()
                if let data = try? JSONSerialization.data(withJSONObject: reply),
                   let json = String(data: data, encoding: .utf8) {
                    self?.dispatchWebEvent(name: "helle:aiCompletion", detailJSON: json)
                }
            }
        case "syncAppearance":
            guard let payload = body["payload"] as? [String: Any] else { return }
            if let theme = payload["theme"] as? String {
                attachedWindow?.appearance = NSAppearance(
                    named: theme == "slate-dark" ? .darkAqua : .aqua
                )
            }
            if let locale = payload["locale"] as? String {
                onLocaleChanged?(locale)
            }
        case "syncTitlebarHitRegions":
            guard let payload = body["payload"] as? [String: Any],
                  let mainWindow = attachedWindow as? HelleMainWindow else {
                return
            }
            if let bandHeight = payload["dragBandHeight"] as? Double, bandHeight > 0 {
                mainWindow.titlebarDragBandHeight = CGFloat(bandHeight)
            }
            if let rawRects = payload["interactiveRects"] as? [[String: Any]] {
                mainWindow.titlebarInteractiveRects = rawRects.compactMap { item in
                    guard let x = item["x"] as? Double,
                          let y = item["y"] as? Double,
                          let w = item["width"] as? Double,
                          let h = item["height"] as? Double else {
                        return nil
                    }
                    return CGRect(x: x, y: y, width: w, height: h)
                }
            }
        case "performWindowClose":
            attachedWindow?.performClose(nil)
        case "beginWindowDrag":
            if let event = NSApp.currentEvent {
                attachedWindow?.performDrag(with: event)
            }
        case "zoomWindow":
            (attachedWindow as? HelleMainWindow)?.performTitlebarDoubleClickAction()
                ?? attachedWindow?.performZoom(nil)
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
            utterance.voice = AVSpeechSynthesisVoice(language: HelleHostConstants.germanLocaleId)
        }
        utterance.rate = AVSpeechUtteranceDefaultSpeechRate * max(0.65, min(rateMultiplier, 1.25))
        synthesizer.speak(utterance)
    }

    nonisolated public func speechSynthesizer(
        _ synthesizer: AVSpeechSynthesizer,
        willSpeakRangeOfSpeechString characterRange: NSRange,
        utterance: AVSpeechUtterance
    ) {
        let idx = characterRange.location
        Task { @MainActor [weak self] in
            self?.dispatchWebEvent(name: "helle:ttsBoundary", detailJSON: "{\"charIndex\":\(idx)}")
        }
    }

    nonisolated public func speechSynthesizer(
        _ synthesizer: AVSpeechSynthesizer,
        didFinish utterance: AVSpeechUtterance
    ) {
        Task { @MainActor [weak self] in
            self?.dispatchWebEvent(name: "helle:ttsBoundary", detailJSON: "{\"done\":true}")
        }
    }
}

@MainActor
public enum HelleMenuBuilder {
    public static func buildMainMenu(locale: String, target: AnyObject, action: Selector) -> NSMenu {
        let isFr = locale != "en"
        let mainMenu = NSMenu()

        func cmd(_ title: String, _ key: String, _ mods: NSEvent.ModifierFlags = [.command], _ id: String) -> NSMenuItem {
            let item = NSMenuItem(title: title, action: action, keyEquivalent: key)
            item.keyEquivalentModifierMask = mods
            item.representedObject = id
            item.target = target
            return item
        }

        // 1. App Menu
        let appItem = NSMenuItem()
        let appMenu = NSMenu()
        appMenu.addItem(withTitle: isFr ? "À propos de Helle" : "About Helle", action: #selector(NSApplication.orderFrontStandardAboutPanel(_:)), keyEquivalent: "")
        appMenu.addItem(.separator())
        appMenu.addItem(cmd(isFr ? "Réglages..." : "Settings...", ",", [.command], "openSettings"))
        appMenu.addItem(cmd(isFr ? "Vérifier les mises à jour..." : "Check for Updates...", "u", [.command, .shift], "checkUpdates"))
        appMenu.addItem(cmd(isFr ? "Exporter les progrès en CSV..." : "Export Progress CSV...", "e", [.command, .shift], "exportCsv"))
        appMenu.addItem(cmd(isFr ? "Exporter le paquet TSV Anki..." : "Export Anki TSV...", "a", [.command, .shift], "exportAnki"))
        appMenu.addItem(.separator())
        appMenu.addItem(withTitle: isFr ? "Quitter Helle" : "Quit Helle", action: #selector(NSApplication.terminate(_:)), keyEquivalent: "q")
        appItem.submenu = appMenu
        mainMenu.addItem(appItem)

        // 2. Edit Menu (with Undo & Redo)
        let editItem = NSMenuItem()
        let editMenu = NSMenu(title: isFr ? "Édition" : "Edit")
        editMenu.addItem(withTitle: isFr ? "Annuler" : "Undo", action: Selector(("undo:")), keyEquivalent: "z")
        let redo = NSMenuItem(title: isFr ? "Rétablir" : "Redo", action: Selector(("redo:")), keyEquivalent: "Z")
        redo.keyEquivalentModifierMask = [.command, .shift]
        editMenu.addItem(redo)
        editMenu.addItem(.separator())
        editMenu.addItem(withTitle: isFr ? "Couper" : "Cut", action: #selector(NSText.cut(_:)), keyEquivalent: "x")
        editMenu.addItem(withTitle: isFr ? "Copier" : "Copy", action: #selector(NSText.copy(_:)), keyEquivalent: "c")
        editMenu.addItem(withTitle: isFr ? "Coller" : "Paste", action: #selector(NSText.paste(_:)), keyEquivalent: "v")
        editMenu.addItem(withTitle: isFr ? "Tout sélectionner" : "Select All", action: #selector(NSText.selectAll(_:)), keyEquivalent: "a")
        editItem.submenu = editMenu
        mainMenu.addItem(editItem)

        // 3. View Menu
        let viewItem = NSMenuItem()
        let viewMenu = NSMenu(title: isFr ? "Présentation" : "View")
        viewMenu.addItem(cmd(isFr ? "Parcours guidé" : "Guided Path", "1", [.command], "strand1"))
        viewMenu.addItem(cmd(isFr ? "Concepts et Grammaire" : "Concepts & Grammar", "2", [.command], "strand2"))
        viewMenu.addItem(cmd(isFr ? "Pratique Active" : "Active Practice", "3", [.command], "strand3"))
        viewMenu.addItem(cmd(isFr ? "Immersion Berlin" : "Berlin Immersion", "4", [.command], "strand4"))
        viewMenu.addItem(cmd(isFr ? "Fluidité et Voix" : "Fluency and Voice", "5", [.command], "strand5"))
        viewMenu.addItem(.separator())
        viewMenu.addItem(cmd(isFr ? "Arbre et Verbes" : "Verb Tree & Matrix", "6", [.command], "strand6"))
        viewMenu.addItem(cmd(isFr ? "Noms et Komposita" : "Nouns & Komposita", "7", [.command], "strand7"))
        viewMenu.addItem(cmd(isFr ? "Cas et Prépositions" : "Cases & Prepositions", "8", [.command], "strand8"))
        viewMenu.addItem(cmd(isFr ? "Compagnon Cornelsen" : "Cornelsen Companion", "9", [.command], "strand9"))
        viewMenu.addItem(.separator())
        viewMenu.addItem(cmd(isFr ? "Accès rapide Spotlight..." : "Quick Jump...", "k", [.command], "openSearch"))
        viewMenu.addItem(cmd(isFr ? "Barre latérale" : "Toggle Sidebar", "s", [.command, .control], "toggleSidebar"))
        viewMenu.addItem(cmd(isFr ? "Inspecteur" : "Toggle Inspector", "i", [.command, .option], "toggleInspector"))
        viewMenu.addItem(.separator())
        viewMenu.addItem(cmd(isFr ? "Agrandir l'arbre" : "Zoom In Tree", "+", [.command], "zoomIn"))
        viewMenu.addItem(cmd(isFr ? "Réduire l'arbre" : "Zoom Out Tree", "-", [.command], "zoomOut"))
        viewMenu.addItem(cmd(isFr ? "Taille réelle" : "Actual Size", "0", [.command], "zoomReset"))
        viewItem.submenu = viewMenu
        mainMenu.addItem(viewItem)

        // 4. Study Menu
        let studyItem = NSMenuItem()
        let studyMenu = NSMenu(title: isFr ? "Étude" : "Study")
        studyMenu.addItem(cmd(isFr ? "Écouter la sélection" : "Listen to Selection", "l", [.command], "playSelection"))
        studyMenu.addItem(cmd(isFr ? "Recalibrer mon niveau..." : "Run Placement Calibration...", "r", [.command, .shift], "runCalibration"))
        studyItem.submenu = studyMenu
        mainMenu.addItem(studyItem)

        // 5. Window Menu
        let winItem = NSMenuItem()
        let winMenu = NSMenu(title: isFr ? "Fenêtre" : "Window")
        winMenu.addItem(cmd(isFr ? "Fermer" : "Close", "w", [.command], "closeOrDismiss"))
        winMenu.addItem(.separator())
        winMenu.addItem(withTitle: isFr ? "Placer dans le Dock" : "Minimize", action: #selector(NSWindow.performMiniaturize(_:)), keyEquivalent: "m")
        winMenu.addItem(withTitle: isFr ? "Réduire/agrandir" : "Zoom", action: #selector(NSWindow.performZoom(_:)), keyEquivalent: "")
        winItem.submenu = winMenu
        mainMenu.addItem(winItem)

        // 6. Help Menu
        let helpItem = NSMenuItem()
        let helpMenu = NSMenu(title: isFr ? "Aide" : "Help")
        helpMenu.addItem(cmd(isFr ? "Réglages Voix Neurales macOS" : "macOS Neural Voice Settings", "?", [.command, .shift], "openSettings"))
        helpItem.submenu = helpMenu
        mainMenu.addItem(helpItem)

        if let app = NSApp {
            app.windowsMenu = winMenu
            app.helpMenu = helpMenu
        }
        return mainMenu
    }
}

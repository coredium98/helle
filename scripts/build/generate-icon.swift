import AppKit
import Foundation

enum IconDesignTokens {
    static let squircleInsetRatio: CGFloat = 0.08
    static let squircleCornerRatio: CGFloat = 0.225
    static let paperTop = NSColor(calibratedRed: 0.98, green: 0.97, blue: 0.95, alpha: 1.0)
    static let paperBottom = NSColor(calibratedRed: 0.92, green: 0.94, blue: 0.98, alpha: 1.0)
    static let rimStroke = NSColor(calibratedRed: 0.05, green: 0.36, blue: 0.72, alpha: 0.20)
    static let prefixBlue = NSColor(calibratedRed: 0.00, green: 0.40, blue: 0.80, alpha: 1.0)
    static let stemNavy = NSColor(calibratedRed: 0.12, green: 0.23, blue: 0.37, alpha: 1.0)
    static let bracketStroke = NSColor(calibratedRed: 0.00, green: 0.40, blue: 0.80, alpha: 0.94)

    static let specs: [(filename: String, pixels: Int)] = [
        ("icon_16x16.png", 16),
        ("icon_16x16@2x.png", 32),
        ("icon_32x32.png", 32),
        ("icon_32x32@2x.png", 64),
        ("icon_128x128.png", 128),
        ("icon_128x128@2x.png", 256),
        ("icon_256x256.png", 256),
        ("icon_256x256@2x.png", 512),
        ("icon_512x512.png", 512),
        ("icon_512x512@2x.png", 1024)
    ]
}

enum IconGenerationError: Error {
    case bitmapAllocationFailed(Int)
    case gradientAllocationFailed
    case pngEncodingFailed(Int)
}

let args = CommandLine.arguments
guard args.count >= 2 else {
    fputs("Usage: swift generate-icon.swift <AppIcon.iconset>\n", stderr)
    exit(1)
}

let outDir = URL(fileURLWithPath: args[1], isDirectory: true)

func drawIcon(size: Int) throws -> Data {
    let s = CGFloat(size)
    guard let rep = NSBitmapImageRep(
        bitmapDataPlanes: nil,
        pixelsWide: size,
        pixelsHigh: size,
        bitsPerSample: 8,
        samplesPerPixel: 4,
        hasAlpha: true,
        isPlanar: false,
        colorSpaceName: .deviceRGB,
        bytesPerRow: 0,
        bitsPerPixel: 0
    ) else {
        throw IconGenerationError.bitmapAllocationFailed(size)
    }

    NSGraphicsContext.saveGraphicsState()
    defer { NSGraphicsContext.restoreGraphicsState() }
    NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)

    let inset = s * IconDesignTokens.squircleInsetRatio
    let rect = NSRect(x: inset, y: inset, width: s - inset * 2, height: s - inset * 2)
    let radius = rect.width * IconDesignTokens.squircleCornerRatio
    let squircle = NSBezierPath(roundedRect: rect, xRadius: radius, yRadius: radius)

    guard let bgGradient = NSGradient(colors: [
        IconDesignTokens.paperTop,
        IconDesignTokens.paperBottom
    ]) else {
        throw IconGenerationError.gradientAllocationFailed
    }
    bgGradient.draw(in: squircle, angle: -55)

    IconDesignTokens.rimStroke.setStroke()
    squircle.lineWidth = max(1, s * 0.015)
    squircle.stroke()

    let leftBrick = NSRect(x: s * 0.21, y: s * 0.35, width: s * 0.25, height: s * 0.28)
    let rightBrick = NSRect(x: s * 0.50, y: s * 0.35, width: s * 0.29, height: s * 0.28)
    let brickRadius = s * 0.055

    let p1 = NSBezierPath(roundedRect: leftBrick, xRadius: brickRadius, yRadius: brickRadius)
    IconDesignTokens.prefixBlue.setFill()
    p1.fill()

    let p2 = NSBezierPath(roundedRect: rightBrick, xRadius: brickRadius, yRadius: brickRadius)
    IconDesignTokens.stemNavy.setFill()
    p2.fill()

    let arc = NSBezierPath()
    arc.move(to: NSPoint(x: leftBrick.midX, y: leftBrick.maxY + s * 0.035))
    arc.curve(
        to: NSPoint(x: rightBrick.midX, y: rightBrick.maxY + s * 0.035),
        controlPoint1: NSPoint(x: leftBrick.midX + s * 0.08, y: s * 0.80),
        controlPoint2: NSPoint(x: rightBrick.midX - s * 0.08, y: s * 0.80)
    )
    arc.lineWidth = max(2, s * 0.034)
    arc.lineCapStyle = .round
    IconDesignTokens.bracketStroke.setStroke()
    arc.stroke()

    guard let pngData = rep.representation(using: .png, properties: [:]) else {
        throw IconGenerationError.pngEncodingFailed(size)
    }
    return pngData
}

for spec in IconDesignTokens.specs {
    let data = try drawIcon(size: spec.pixels)
    try data.write(to: outDir.appendingPathComponent(spec.filename))
}

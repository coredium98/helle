import AppKit
import Foundation

let args = CommandLine.arguments
guard args.count >= 2 else {
    fputs("Usage: swift generate-icon.swift <AppIcon.iconset>\n", stderr)
    exit(1)
}

let outDir = URL(fileURLWithPath: args[1], isDirectory: true)

func drawIcon(size: Int) -> Data {
    let s = CGFloat(size)
    let rep = NSBitmapImageRep(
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
    )!

    NSGraphicsContext.saveGraphicsState()
    NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)

    let inset = s * 0.08
    let rect = NSRect(x: inset, y: inset, width: s - inset * 2, height: s - inset * 2)
    let radius = rect.width * 0.225
    let squircle = NSBezierPath(roundedRect: rect, xRadius: radius, yRadius: radius)

    let bgGradient = NSGradient(colors: [
        NSColor(calibratedRed: 0.98, green: 0.96, blue: 0.92, alpha: 1.0),
        NSColor(calibratedRed: 0.91, green: 0.94, blue: 0.99, alpha: 1.0)
    ])!
    bgGradient.draw(in: squircle, angle: -55)

    NSColor(calibratedRed: 0.05, green: 0.36, blue: 0.72, alpha: 0.18).setStroke()
    squircle.lineWidth = max(1, s * 0.015)
    squircle.stroke()

    // Two magnetic interlocking word bricks forming Helle's signature
    let leftBrick = NSRect(x: s * 0.21, y: s * 0.36, width: s * 0.25, height: s * 0.28)
    let rightBrick = NSRect(x: s * 0.50, y: s * 0.36, width: s * 0.29, height: s * 0.28)

    let p1 = NSBezierPath(roundedRect: leftBrick, xRadius: s * 0.055, yRadius: s * 0.055)
    NSColor(calibratedRed: 0.04, green: 0.38, blue: 0.76, alpha: 1.0).setFill()
    p1.fill()

    let p2 = NSBezierPath(roundedRect: rightBrick, xRadius: s * 0.055, yRadius: s * 0.055)
    NSColor(calibratedRed: 0.12, green: 0.22, blue: 0.36, alpha: 1.0).setFill()
    p2.fill()

    // Satzklammer luminous overhead arc connecting the two bricks
    let arc = NSBezierPath()
    arc.move(to: NSPoint(x: leftBrick.midX, y: leftBrick.maxY + s * 0.03))
    arc.curve(
        to: NSPoint(x: rightBrick.midX, y: rightBrick.maxY + s * 0.03),
        controlPoint1: NSPoint(x: leftBrick.midX + s * 0.08, y: s * 0.80),
        controlPoint2: NSPoint(x: rightBrick.midX - s * 0.08, y: s * 0.80)
    )
    arc.lineWidth = max(2, s * 0.032)
    arc.lineCapStyle = .round
    NSColor(calibratedRed: 0.04, green: 0.38, blue: 0.76, alpha: 0.92).setStroke()
    arc.stroke()

    NSGraphicsContext.restoreGraphicsState()
    return rep.representation(using: .png, properties: [:])!
}

let specs: [(String, Int)] = [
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

for (filename, px) in specs {
    let data = drawIcon(size: px)
    try data.write(to: outDir.appendingPathComponent(filename))
}

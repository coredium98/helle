// swift-tools-version: 6.0

import PackageDescription

let package = Package(
    name: "Helle",
    platforms: [
        .macOS(.v14)
    ],
    products: [
        .library(name: "HelleCore", targets: ["HelleCore"]),
        .executable(name: "Helle", targets: ["HelleApp"])
    ],
    targets: [
        .target(
            name: "HelleCore",
            path: "apps/desktop-macos/Sources/HelleCore"
        ),
        .executableTarget(
            name: "HelleApp",
            dependencies: ["HelleCore"],
            path: "apps/desktop-macos/Sources/HelleApp"
        ),
        .testTarget(
            name: "HelleCoreTests",
            dependencies: ["HelleCore"],
            path: "apps/desktop-macos/Tests/HelleCoreTests"
        )
    ]
)

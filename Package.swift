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
            path: "apps/desktop/Sources/HelleCore"
        ),
        .executableTarget(
            name: "HelleApp",
            dependencies: ["HelleCore"],
            path: "apps/desktop/Sources/HelleApp"
        ),
        .testTarget(
            name: "HelleCoreTests",
            dependencies: ["HelleCore"],
            path: "apps/desktop/Tests/HelleCoreTests"
        )
    ]
)

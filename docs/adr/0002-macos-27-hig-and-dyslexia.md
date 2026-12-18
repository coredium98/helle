# ADR 0002: Apple macOS 27 Liquid Glass Hierarchy Paired with Dyslexia Reading Ergonomics

- Status: Accepted
- Date: 2026-12-18

## Context

Apple's macOS 27 Human Interface Guidelines specify `Liquid Glass` exclusively for navigation and control chrome floating above content, explicitly forbidding `Liquid Glass` inside the content layer. Simultaneously, eye-tracking studies on dyslexia (Rello and Baeza-Yates) show that pure black/neon themes, italics, and unsegmented long words induce halation and visual crowding.

## Decision

1. Render Sidebar and floating Toolbar capsules (max 3 groups, `28x28pt` targets, `1pt` split dividers) in translucent `Liquid Glass` (`regular` variant) with a user-configurable opacity slider and full `Reduce Transparency` / `Increase Contrast` fallbacks.
2. Render the central learning canvas and trailing Inspector on Warm Matte Paper (`#FAF8F5` Light / `#1E1E22` Dark), completely free of glass blur, pure `#000000` / `#FFFFFF` glare, or italic typography.
3. Encode German morphological structure via geometric brick shape (`[an] ╌ [kom·men]` split magnetic joint vs `[be·kom·men]` welded monobloc vs `[ÚM] ╌ [fah·ren]` stress-shift toggle), explicit middle-dot morpheme segmentation, and a strict `>= 16px` font floor on all `lang="de"` text.

# Guided Scroll & Spline Movement (StoryScene) Implementation Plan

Transition the application from free flight (`RunwayScene`) to guided scroll/spline movement (`StoryScene`) as specified in the project architecture, linking all 14 chronological milestones from `timeline.ts`, restoring interactive building cutaways, and wiring up the UI (TopBar, DetailDrawer, CliboTerminal).

## User Review Required

> [!IMPORTANT]
> This plan transitions the 3D world engine from free flight (`RunwayScene`) to guided scroll & touch-swipe spline navigation (`StoryScene`), which matches the primary UX specification ("Scroll = Story Momentum").

## Proposed Changes

### World Engine & Chapters
#### [MODIFY] [StoryScene.ts](file:///C:/Users/Clayt/Documents/Development/claybytes-za/src/world/StoryScene.ts)
- Uncomment and modernize `StoryScene.ts` to map `TIMELINE_MILESTONES` along a `CatmullRomCurve3` spline.
- Implement camera follow along spline tangent, raycasting for interactives (plaques, books, bootcamp CTA), and chapter culling.
- Add power-up pickup spark burst pool and character evolution updates.

#### [MODIFY] [App.tsx](file:///C:/Users/Clayt/Documents/Development/claybytes-za/src/App.tsx)
- Replace `RunwayScene` with `StoryScene`.
- Wire up active chapter state, telemetry, DetailDrawer on interactive click, and TopBar chapter jump.

## Verification Plan

### Automated Tests
- Run `npm run build` to verify TypeScript compilation and zero build errors.

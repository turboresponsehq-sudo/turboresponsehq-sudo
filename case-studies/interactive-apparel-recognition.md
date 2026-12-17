# Interactive Apparel Recognition — Creative Technology & Computer Vision

**Status:** Deployed recognition prototype. The linked source documents an implementation snapshot; real-garment performance and media integrations require separate validation.

## Business problem
Physical apparel is typically a static product. The Atlanta Archives concept explores how clothing can become an interactive cultural storytelling experience.

## Architecture
```mermaid
flowchart LR
    A[Mobile camera] --> B[Image feature extraction]
    C[Local reference artwork] --> D[Feature matching]
    B --> D
    D --> E[Recognition result]
    E --> F[Visual unlock experience]
```

## Implementation
- Browser camera capture with React and TypeScript.
- OpenCV.js ORB image-feature matching against reference images stored in IndexedDB.
- Recognition-triggered visual unlock and audio cue in the documented prototype.
- Mobile-first interaction and a future path toward linked cultural media.

## My contribution
Product concept, creative direction, interaction design, AI-assisted implementation and deployment.

## Evaluation
Test lighting, viewing distance, camera permissions, similar artwork, false matches and first-time device setup. The documented prototype requires device-level reference setup; multimedia playback is not claimed as complete here.

**Technologies:** Computer vision, OpenCV.js, ORB, Canvas, IndexedDB, mobile web, React, TypeScript.

[Prototype](https://turboresponsehq.ai/atlanta-archives) · [Recognition code snapshot](https://github.com/turboresponsehq-sudo/turbo-response/blob/2c3b9038e1934889e6cba6de89d7891b3350eeed/client/src/zakhy/pages/AtlantaArchiveScanner.tsx)

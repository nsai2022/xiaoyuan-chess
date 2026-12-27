# Wilderness 0.13.1 performance regression
Test environment: Linux headless Chromium 156, mobile viewport 402×880, device scale 3.2, software raster, CDP CPU throttle ×4, seed 115414, warmed camera; not a physical Android device. A timing sample at 16.7ms does not establish that every real-device frame is 60fps. Cold snapshot creation, massive camera jumps and animated combat can still be slower.

| Scenario | baseline 0.13.0 RAF interval median / p95 (ms) | 0.13.1 same camera scenario (ms) |
|---|---:|---:|
| Day pan | 116.7 / 216.6 | 16.7 / 16.8 |
| Day zoom | 100 / 116.7 | 16.7 / 16.8 |
| Selected pan | 133.3 / 216.6 | 16.7 / 16.8 |
| Dense pan | 100 / 250 | 16.7 / 16.8 |
| Night pan | 199.9 / 333.3 | 16.7 / 16.7 |
| Unlimited sight, remote pan | unsupported | 16.7 / 16.8 |

Baseline measured full redraw; candidate uses retained compositor preview during gesture and exact full-resolution repaint at release. Camera CPU median on day pan dropped from 56.4ms to 0.2ms in these runs; CPU timings are sampling medians, not end-to-end latency. Full map sight retained 14 active chunks and 539 live objects during the pan fixture. Forced missing terrain bitmap drew a non-transparent fallback tile. Terrain mixing pixel parity across 35 randomized cases; representative settled classic canvas mean absolute pixel difference 0.083/255, 0.10% pixels differed by more than 20 in any channel (cached tree/glow sampling differences).
Regression: 40×9 legacy actions, three Boss timelines, flash probability/cooldown, one-million-cell world, 45 remote transitions, compact exploration, 60 non-mutating previews, all four full-sight phases; ten browser scenarios including HUD context/visible viewport, contact, hitstop, camera, map, actual attacks and developer panel.

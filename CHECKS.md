# Playtest notes · 20 December 2026

## Repeatable checks

From the root of the review branch, with Node installed, run these commands.

```sh
node tests/play.cjs
node tools/pack.cjs
node tests/offline.cjs
node tests/browser.cjs
```

Open `Check-IV.html#test` in a WebGL browser. Its title changes to PASS on completion. The diagnostic file runs a separate copy of the packaged game. It ignores local progress and suppresses writes. The other diagnostic views are `#phone`, `#stairs`, `#bells` and `#read`.

## What passed

| Check | What it covered |
| --- | --- |
| Node walkthroughs | Both languages, two aspect ratios, normal and reduced motion, all five doors, summit, alternate house orders, locked passage, sixth room, second visitor, both readings and verse generation |
| Progress and rhythm | A saved house, malformed and blocked storage, one story restarting independently of the other, and relative knock times preserved in the composition |
| Offline file | Every inline script and stylesheet matched the local source, the embedded assets decoded to the source files, the engine license was present and outbound requests were disabled |
| Chrome on macOS | WebGL shader compilation, synthetic touch on the staircase and door, both routes and readings, language switch on the last line, PNG generation and PCM WAV header and length |
| Manual Chrome review | Illustrated covers, stairs, thresholds, final reflection, house, play by keyboard, returning to the hall after reload, language switch mid-poem, stepping back one line and starting both journeys fresh |
| Layout review | Desktop, 390 × 844 portrait and 812 × 375 landscape browser views |

The Node walkthrough uses actual Three.js scene graphs with a simulated DOM and no GPU or speakers. Browser checks exercise the renderer and offline audio. A physical phone, live speaker balance, installed speech voices and OS download dialogs have not been tested.

The reviewed standalone is 7,510,317 bytes. Its SHA-256 digest is `4ec206e6686a86cbd69033cb3baa36c867bb4d00c2f66b40abcc202439b5f156`.


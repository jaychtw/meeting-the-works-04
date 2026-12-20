# Meeting the Works IV · Edgar Allan Poe

*Five doors. Then the open sky.*  
*Knock in a rhythm you will remember.*

[Play at Jolly Chubby Studio](https://jollychubbystudio.com/meeting-the-works-04/) · [The Tower of Remembrance](https://jollychubbystudio.com/meeting-the-works-04/#tower) · [The House That Listens](https://jollychubbystudio.com/meeting-the-works-04/#house) · [Download the offline edition](https://github.com/jaychtw/meeting-the-works-04/raw/refs/heads/main/Meeting-the-Works-IV.html)

Two first-person interpretations of eight works by Edgar Allan Poe, playable in English and Traditional Chinese.

**走進名作之中 IV · 愛倫・坡**　登上石塔，推開五扇門，在雨中遇見烏鴉。也可以叩響老宅的大門，讓它記住你的節奏，把這一夜寫成一首詩。

![A raven in the moonlight above a house beside the water](press/meeting-the-works-iv.png)

## Open the book

Download the standalone edition above or rebuild both editions with Node.js in the repository root.

```sh
node tools/pack.cjs
```

Open `Meeting-the-Works-IV.html` directly in a modern WebGL browser. The one-file edition includes the engine, illustrations, three-dimensional props, text, score and credits. It works without a connection. To develop against the individual files, serve this directory with a static HTTP server and open `lobby.html`. The optional anchors `#tower` and `#house` go straight into either story.

## I · The Tower of Remembrance

Follow one stone spiral from a pulse beneath the floor to a moonlit shore. Stop at each landing. The door opens onto a small stage. Lean in, step back, or stay. There is no danger in missing the pendulum's swing.

The climb follows the stair rail. Drag to look around. The menu lets you revisit any landing. At the summit, wait for the weather to turn.

## II · The House That Listens

Knock once or several times. The interval between each pair matters. Press **Enter** on the screen. The five rooms around the hall can be visited in any order. The bright door plates mark the rooms that remember you.

Try asking the raven a different question, extinguishing the lamp, removing a brick or ringing the bells in a melody of your own. The seven colours pass through a single ballroom. The sixth door leads below the hall.

At the end choose **Keep the manuscript** for a printable illustrated poem and a playable WAV. The poem follows the order of the rooms and choices you made. The music uses your last 64 bell notes, sounds of the visit and the timing of your original knock.

## A reading for one voice

From the last page of either journey, choose **Read The Raven aloud**. Tap a line or press Space when you are ready for the next. Left and Right move through the three stanzas. Switching languages keeps your place. The poem waits in silence for you.

## Controls and comfort

| Input | Action |
| --- | --- |
| Tap, click, or use the buttons | Interact with a door, prop or scene |
| Drag or use A / D, ← / → | Look or turn |
| W / S, ↑ / ↓ | Walk forward or back where the path allows |
| Space or E | Main action |
| Number keys 1–9 | Select a button from left to right. The four bells use 1–4 |
| Esc or P | Menu and pause |
| M | Toggle sound |

The reading guide offers volume, captions for sound cues, reduced motion, and optional spoken fragments with a compatible installed voice. Expect dim interiors, a heartbeat and brief lighting changes. Every route has visible controls. The two stories save separately to local browser storage when available. If storage is restricted, keep the page open. Keep your manuscript and music before starting that story over.

**繁體中文**　從書頁右下角切換語言。選擇《記憶之塔》逐層登塔，或以自己的節奏敲門，走進《聆聽之屋》。輕觸場景或下方按鈕互動，拖曳環顧。兩篇進度分開儲存在本機。完成任一篇後，翻開末頁，照自己的節奏朗誦〈烏鴉〉。完成《聆聽之屋》後可收藏手稿與樂曲。

## Workshop

The runtime uses local Three.js r128, custom WebGL shaders, Web Audio and Canvas. It does not access the microphone or send gameplay data to a service. The playable scenes combine modeled architecture and moving props with illustrated backdrops. The portrait is a still historical photograph.

- [Design](DESIGN.md) and [credits](SOURCES.md)
- [Checks and reproduction](CHECKS.md)
- [Editable Blender collection](models/Midnight.blend) and [generator](tools/workshop.py). The generator rebuilds both the blend and the runtime mesh archive. Back up handmade changes before running it.
- [Web entry point](index.html), [runtime](src) and [offline packer](tools/pack.cjs)

The hosted edition uses the same game as the standalone file and adds [sharing metadata](press/share.html). The catalog art in [press](press) was created with OpenAI image generation.

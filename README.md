# Family quiz night

A quiz for the whole family. Everyone plays on their own phone, answers the same questions, and climbs one leaderboard. 2,702 questions in 14 subjects, including flags, map outlines, shadow pictures, emoji puzzles and animated clips.

## Put it online (once)

1. Make this repository public: Settings, General, Danger Zone, Change visibility. (GitHub Pages needs a public repository on the free plan.)
2. Settings, Pages, Branch: `main`, folder `/ (root)`, Save.
3. After a minute the game is at `https://iand74.github.io/family-quiz/`.

## Play

The quiz master picks the subjects, one to three rounds, and how many questions are in each round. After each answer the phones wait for everyone, then move on together. The host can skip someone who has gone, and nobody is waited for longer than the question allows.

One person taps **Start a new game** and shows the QR code. Everyone else scans it. No accounts are needed.
Every phone keeps a copy of the scores, and the copies merge whenever phones play together. Clearing a browser's data clears that phone's copy.

## How it works

- `questions.js`: written questions, one per line. Add new ones at the end of a subject.
- `pics.js`: picture art, flags, map outlines and picture puzzles.
- `clips.js`: the animated clips. `bank.js`: subjects, sums and game codes.
- `net.js`: sharing scores, phone to phone (WebRTC). The free public PeerJS server introduces the phones. When a network blocks direct links, scores also travel through free public MQTT relays (Eclipse, EMQX and HiveMQ), encrypted with a key made from the game code.
- `app.js`, `index.html`: screens and play.

## Credits

Twemoji (CC BY 4.0), flag-icons (MIT), Natural Earth via world-atlas (public domain), PeerJS (MIT), MQTT.js (MIT), qrcode-generator (MIT).

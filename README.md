# Wild Chase — Predator & Prey

A browser-based 3D chase game set in a procedural forest. The predator hunts by contact. The prey can take cover, hold two forest clearings, and escape along the trail. Over six rounds, each player gets three turns in each role.

[Play Wild Chase](https://wild-chase-savanna.amplemacaw15.chatgpt.site/)

## Play locally

Use Python 3 and a modern browser with WebGL support. Extract the archive, open a terminal in the folder containing this README, and run the following command.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

On Windows, use `py -3` in place of `python3`. Open [the local lobby](http://127.0.0.1:8000/), choose a game mode, and select your animals. Stop the server with Ctrl+C. The repository includes the JavaScript dependencies and serves directly from disk over HTTP. There is no package installation or build step.

## Game features

- Play solo against the computer, share a local split-screen match, or connect two devices using an eight-character room code.
- Preview animals in 3D, switch roles between rounds, and use animal abilities, sprinting, and jumps during a chase.
- Use keyboard or on-screen touch controls. A rear-view display lets a human prey player check behind them.

## Source layout and technologies

| Path | Contents |
| --- | --- |
| `dist/` | HTML entry points, CSS, and native JavaScript modules for the lobby, match rules, physics, input, sound, and networking |
| `dist/assets/` | Animal models, textures, forest imagery, and asset notices |
| `dist/vendor/` | Bundled Three.js renderers, procedural animal code, EZ Tree, PeerJS, and their license notices |
| `tests/` | Node.js checks for game rules, controls, audio, scoring, and online protocol behavior |
| `.openai/hosting.json` | Original Sites configuration identifying the project and its static document root |

Run the included checks from the repository root with Node.js 24 using `node --test`.

## Hosting and online play

Any static HTTP server can serve the contents of `dist/`. The original project has no application backend or database in its source tree. Sites manages the live domain, HTTPS, and deployment infrastructure separately. The stylesheets request fonts from Google Fonts.

Online rooms use PeerJS Cloud for signaling and WebRTC for gameplay. The host keeps the room open while the other player joins. The upstream PeerJS bundle contains a shared TURN relay login. This portfolio copy omits that relay entry to exclude embedded passwords. Direct connections and STUN discovery remain available. Players on networks that require a relay will need a TURN service with credentials supplied at runtime. The signaling and relay services are hosted externally.

## Provenance and credits

Exported from Wild Chase saved version 23, Git commit `13b6cea51d66954a235117d7fd52ca13cd412519`. The export adds this README and a .gitignore. The PeerJS relay entry described above is the only edit to a tracked file.

Three.js, the procedural animal library, EZ Tree, and PeerJS carry MIT notices. The project credits Poly Haven and ambientCG for CC0 environment assets and OpenAI ImageGen for lobby artwork. See the [original credits](dist/credits.txt) and [tree asset attribution](dist/assets/ez-tree/LICENSE.md) for authors, source revisions, and individual terms. Original license and notice files accompany the libraries. The source repository supplies no project-wide license.

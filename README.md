# Scratch Arena • Gull Harbor

## Play immediately

Open index.html in a modern browser and choose **Practice**. All art, sounds, rules and AI are embedded. On phones that open HTML as a text preview, open the hosted URL in the browser instead.

Tap one of four cards or press 1–4. Tap the field to deploy. On touchscreens, hold on the arena to preview, drag to aim and lift to commit. Drag outside the field to cancel. Troops and buildings go below the river. Spells can start anywhere. Tide travels up your screen. Tap a selected card again or press Escape to deselect.

You always defend the bottom. Tower colors show the team. CUT indicates a bleed, BURN indicates toxin, STOP indicates a stun, and arrows show speed changes. A gold bubble absorbs damage. Press Settings to adjust sound, damage numbers and shake.

## Play online with friends

The simplest deployment uses one Node web service for both the game and WebSockets. No separate static site is needed.

1. Extract the ZIP and put the contents in the root of a new private repository on your preferred hosting service. Use a web service with Node 24, WebSocket upgrades, HTTPS and a persistent writable disk. A static site or short-lived serverless function cannot run this server.
2. Use **npm ci --omit=dev** as the install command and **npm start** as the start command. Alternatively deploy the supplied Dockerfile. Use a single running instance. The service reads PORT or defaults to 8080. Use / as the health endpoint.
3. Mount durable storage at /data and set DATA_DIR to /data. Give the Node process write access. The Docker image runs as the node user. Without a mount the default ./data directory on a temporary host may disappear during redeployment.
4. Open the public HTTPS address and set your player name. Use **Play with Friends** and choose **Create 1v1** or **Create 2v2**. Copy the invite. Your friends open it and press **Join**. They can also enter the six-character code or choose **Spectate**. Each player needs a separate browser profile or device.
5. In private 2v2 the first and third players start together. Once all four join, the host can press **Team up** next to an opponent before the first game. Changing teams resets readiness. Everyone presses **Ready up**. Both teams share their own three towers. Partners have separate decks and energy. The Left and Right buttons mark a bridge only for your partner and you.
6. **Find match** pairs real players in order of arrival for the requested size. An empty queue waits indefinitely. Press Back to leave. Public invites allow spectating only. Public wins award 25 trophies and losses cost 12, with a floor of zero. Private games grant progression without trophies.

For a local test, install Node 24 and run these commands in the extracted directory.

```sh
npm ci
npm test
npm start
```

Open http://localhost:8080 in two different browser profiles. For two devices on a trusted LAN use the host computer’s LAN address on port 8080. Localhost refers to the device opening the link. On plain HTTP the copy button may show a manual copy prompt.

### Separate static hosting

Deploy the Node service first. Set DEFAULT_SERVER in network.js to the full secure WebSocket address such as wss://arena.example.org and run npm run build. Upload only the resulting index.html to the static host. Alternatively set the server address in Settings on each device. An invite includes the room code, so it works best when the address is built in. Keep the server and web build on the same release. The frontend must be allowed to run JavaScript and connect to the WebSocket host.

### Accounts and recovery

Practice saves are local. To manage online cards, open Play with Friends → Connect & edit online deck. Return to the menu while connected to see online rewards. Practice switches to the separate offline profile.

Online identity is a random browser key specific to this site and server address. Keep that browser data private. Clearing it, switching origins or using another browser creates a separate identity. There is no password recovery or cross-device login. The server keeps profiles in files named by a hash of the key. Back up DATA_DIR.

A lost connection triggers retries while the page remains open. The server holds a seat for roughly 30–35 seconds after detecting disconnect. The clock keeps running. Leaving or timing out forfeits the team’s match. Ready up again for a rematch. If someone has left, create another room. Restarting the service clears live matches and rooms.

## Battle and progression

- Start with 5 energy, cap 10. Regenerate one every 2.7 seconds. After 120 seconds the rate doubles. It triples at 270 seconds. Destroy the enemy central tower to win immediately. At 180 seconds more standing towers wins. A tie starts sudden death for up to 120 more seconds, then total remaining tower HP decides. An exact tie is a draw.
- A qualifying match lasts at least 20 seconds and requires a card play. Earn gold, XP and four copies from your deck. Wins also earn gems. Early ranked forfeits can still lose trophies. Daily and weekly rewards use UTC. Each month starts a new season track.
- Select a deck slot, select a reserve, then press Replace. All 24 deployable cards are available immediately. The 25th option, ShockWave, is a central tower unlocked after three wins. Both partners need it equipped. Three and ten wins unlock new color themes on the same battlefield.
- Levels cap at 50. Most troop HP and basic damage increase by 0.9% of base per level. Secondary effects often stay fixed. Mastery starts at level 5 and pays four gems at 50 recorded uses. Level 10 changes the portrait crop and facing. At 15 choose a reversible specialization. At 20 stars appear in portraits. Squad colors cost eight gems.
- A 20-gold pack contains one chosen copy and three random copies. Upgrades also require card XP. There are no purchases with real money.

## Balance notes and credits

_Coder_King contributed Wave God, Tide, Scratchy and Death. supercoderpro_ contributed Eagle and ShockWave. Both created Titan. The other original designs are Skillet, Poseidon, Super Duck, FireWork, Voodoo, Zombies and Slime. The additional cards are Mirror Knight, Frost Archer, Goblin Engineer, Thunder Ram, Gravity Orb, Guardian, Mimic, Phoenix, Timekeeper, Energy Mill and Lookout.

- Wave God leaves a five-second flood. Friendlies gain 20% attack and movement speed. Enemy movement falls by 35%. Tide hits each target once over nine tiles. The first upgrade adds 10 damage, later levels add 1.2, and each adds 0.01 knockback. Tide and Gravity Orb deal 35% damage to towers.
- Scratchy deals one tick every 0.1 seconds up to 25 ticks per application. Refreshes replace the budget. Five seconds after the last hit, five seconds of immunity begin. Tick strength rises at levels 12, 24, 36 and 48.
- Skillet checks its eight-second toxin cooldown on attack. Poseidon alternates basic and combo strikes. Its rift applies 50 damage up to six times at 2.5-second intervals. Overlapping rifts share a per-target cooldown.
- Super Duck first summons after two seconds. Ducklings have 80 base HP, a 2.7-second attack interval and a 30-second lifetime. Eagle yolk lasts five seconds. Death checks within five tiles on entry and excludes buildings.
- Titan survives once at 1 HP. Direct targeting drops for six seconds. Splash, hazards and existing damage effects can finish it. FireWork revives once, then explodes. Voodoo’s basic strikes deal 18% damage to towers. The witch warps once if she survives a hit at or below 30% HP. Each death void can hit each victim once.
- ShockWave stuns enemy troops for 2.5 seconds on evolution. Its normal and evolved hits stun for one and two seconds. Stuns have a short recovery window. Zombies cost five energy, attack every 2.4 seconds, and share one quake and one reinforcement group per deployment. Slime costs two. Children cannot split again.

## Development and limits

The game runs a fixed 20 Hz simulation. The server sends snapshots about every 80 ms. The client draws with requestAnimationFrame and interpolates movement. Online clients send play requests, and the server checks hand, cost, coordinates, deck, timing and progression. The host resolves movement, combat, randomness, payouts and results. This design does not prevent botting, account farming, collusion or stolen browser keys. Use a trusted group for initial playtesting. For a public launch add recoverable accounts, abuse controls, monitoring, backups and load testing.

Edit the card definitions and Match in engine.js, character drawing in sprites.js, battlefield and effects in art.js, and the application in shell.html, menu.js, network.js and ui.js. Run npm run build after changes. The Node service serves index.html and loads engine.js directly. Restart it after rule changes.

npm test runs rules and multi-client WebSocket checks on port 9833. Optional browser tests require Playwright and Chromium. Install with npm install --no-save playwright and npx playwright install chromium. Run node smoke.js for the standalone file. With npm start running on port 8080, run node onlinecheck.js in a second terminal. CHROME can specify a local Chromium executable.

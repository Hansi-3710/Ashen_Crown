ASHEN CROWN

A 3D survival-combat game, directed with AI

Forest. Sea. Sky. Survive three worlds, one warden.

Browser-based · Three.js · Fully offline · 3 playable levels

============================================================

Developer

  - Game title : Ashen Crown
  - Developer : [Your name] (solo project)
  - Course : Capstone: AI-directed game development
  - Showcase : December 2, 4:30 PM, Esports Lounge, University Gateway Building, Room 315

Quick Links

  - Item : Location
  - Playable build : This repository (see How to Play)
  - AI trailer : /trailer/
  - What I cut and why : PLAN.md
  - Game design document and reflections : REPORT.md (due Dec 9)
  - Prompt archive : PROMPT_LOG.md (due Dec 9)

============================================================

About the Game

You play a lone Warden moving through hostile worlds. Each level changes the rules: on foot in a haunted forest, swimming through a drowned ruin, then flying between floating islands. Every level has its own environment, lighting, fog, weather and procedural soundscape.

Ashen Crown is a playable prototype. I chose to ship three finished, working levels rather than twenty half-built ones. See Scope and Known Limitations for exactly what is in and what I cut.

The Three Levels

  - # : Level : Goal : Core mechanics
  - 1 : Verdant Forest : Take the weapon from the supply crate, defeat all four wolves, activate the beacon, then reach extraction. : Third-person combat, tree climbing, pickups, kill-streak combo
  - 2 : Drowned Sea : Swim first-person through kelp, coral and sunken arches. Collect three caches, then reach the marked extraction point. : Swimming and diving, sharks that pursue and attack, optional third-person swim camera
  - 3 : Sky Islands : Fly between floating islands and defeat the entire flock of eagles to advance. : Flight, boost, aerial strikes

Completing a level unlocks the next one from the completion screen.

============================================================

How to Play

Requirements

- Windows (uses Start Game.bat)
- Node.js 18 or newer
- Google Chrome or Microsoft Edge, current version, with WebGL enabled
- No internet connection needed. All assets and dependencies are bundled.

Quick Start

1. Download or clone this repository and unzip the game folder.
2. Double-click Start Game.bat.
3. The game opens in a Chrome or Edge tab. A small server window also opens.
4. Play. Leave the server window open while playing, and close it with Ctrl + C when you are done.

Not on Windows? Run the bundled server directly from the game folder:
bash
node serve.js

then open the local address it prints in Chrome or Edge.

Controls

  - Input : Action
  - Arrow keys : Move (swim in Level 2, steer in Level 3)
  - Left click : Strike a nearby enemy. Follow the on-screen LEFT CLICK prompt.
  - E : Collect supplies or activate objectives. Follow the PRESS E prompt.
  - C : Grab or release a tree trunk
  - Space / Up : Climb a grabbed tree (Level 1), dive (Level 2), rise (Level 3)
  - Down : Descend
  - Shift : Swim faster (Level 2), boost (Level 3)
  - V : Toggle third-person camera
  - Esc : Pause
  - F, Q : Optional moves and settings

Tips

- Watch the live objective distance readout on screen. It updates as you move.
- Walk within a few meters of a crate or target and the PRESS E prompt appears.
- Chain kills within 8 seconds to build a streak, earning bonus Renown and a small health boost per kill.
- Keep an eye on your four survival meters.

============================================================

Features

- Browser-based 3D survival-combat prototype built on Three.js
- Three fully playable levels with distinct modes: ground combat, underwater swimming, and flight
- Combat system with damage numbers, remaining-enemy-health feedback, and a kill-streak combo
- Enemy groups that scale: four wolves and four rivals in Level 1, sharks in Level 2, an eagle flock in Level 3
- Enemy walk and run pose cycles that speed up as enemies close in
- Tree climbing with a photogrammetric beech model
- Four survival meters, pickups, and a 20-step progression system
- Two camera views (first and third person)
- 20 procedural level soundscapes: forest birds and leaves, underwater bubbles, sky wind, desert gusts, canyon echoes, arena rumble, frost creaks, marsh insects, ember fire, skyrail machinery and a final-boss drone
- Layered audio cues for swing, impact, kill, pickup, beacon, combo and extraction
- Unique palette, lighting, fog and weather for every level
- Dynamic shadows that shrink during jumps and climbing to sell ground contact

============================================================

How I Built It: Human First, AI in the Middle, Human Last

This course grades how I direct AI, not what I can make without it.

  - Craft : Tool chain : What I decided
  - Game code : Three.js engine; AI-assisted JavaScript (game3d.js) [name your AI coding tool] : Game concept, level flow, mechanics, what to cut
  - Environments : AI image generation [name your tool] : Art direction, palette and mood per level
  - Characters : AI-generated action poses [name your tool] : Which poses, how they switch with movement
  - Audio : Procedural soundscapes generated in code : Which sounds fit which world
  - Trailer : AI video, image, voice and music [name your tools] plus real gameplay capture : Shot list, pacing, call to action

My full prompt archive, including failures and key prompts, is in PROMPT_LOG.md. My reflections on where AI helped and where it did not are in REPORT.md.

============================================================

Scope and Known Limitations

I prioritized a build that runs over a feature list that does not. In honesty:

  - Area : Status
  - Levels 1 to 3 : Complete and playable
  - 20-step progression : Present, but later steps reuse an arena instead of 20 unique levels
  - Online multiplayer : Not implemented (cut)
  - Character models : Photoreal image billboards, not rigged 3D models
  - Final art : Files prefixed PLACEHOLDER_ are generated stand-ins, not approved human-authored art
  - Playtesting : Formal human playtest evidence is incomplete

Full reasoning is in PLAN.md.

============================================================

Repository Structure

ASHEN_CROWN_Offline_Game/
├── index.html            Game entry page
├── game3d.js             Main game logic
├── serve.js              Small local web server
├── Start Game.bat        One-click launcher (Windows)
├── README.txt            Original in-game readme
└── assets/
    ├── audio/            Strike effect and forest ambience
    ├── characters/       Player, enemy and creature sprites
    ├── environments/     Level backdrops and terrain textures
    ├── models/           Photogrammetric beech tree (.glb)
    └── vendor/           Bundled Three.js, GLTFLoader, utilities
trailer/                  AI trailer (MP4 or link)
PLAN.md                   What I cut and why
REPORT.md                 Game design document and reflections
PROMPT_LOG.md             Complete prompt archive

============================================================

Credits and Licenses

  - Item : License / source
  - Three.js, GLTFLoader, BufferGeometryUtils : MIT License. See assets/vendor/THREE-LICENSE.txt
  - Realistic beech tree model : Photogrammetric asset used under the Fab Standard License
  - Environment art, character poses : AI-generated for this project. PLACEHOLDER_ files are evaluation placeholders
  - Trailer : Made with AI video, image, voice and music tools, plus real gameplay [list tools]

============================================================

Troubleshooting

  - Problem : Fix
  - Black screen or no 3D : Enable WebGL / hardware acceleration in Chrome or Edge, and update your browser
  - Browser tab does not open : Open the address shown in the server window manually
  - "node is not recognized" : Install Node.js 18+ from nodejs.org and run Start Game.bat again
  - No sound : Click inside the game once (browsers block audio until you interact) and check your volume
  - Game stops responding : Close the server window (Ctrl + C) and relaunch Start Game.bat

============================================================

Ashen Crown · [Your name] · Capstone Showcase, December 2

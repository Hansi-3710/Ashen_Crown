# ASHEN CROWN — Report

**Studio:** Solo project  
**Member:** Hansini Podila  
**Prepared:** December 9, 2026  
**Prompt archive:** see [PROMPT_LOG.md](PROMPT_LOG.md). References like **(P16)** point to entries there.

---

# Part 1: Game Design Document

## 1. One-sentence pitch
ASHEN CROWN is a third-person survival adventure where I gather supplies, fight dangerous rivals, and move through changing environments toward a final crown.

## 2. Core loop
1. Read the stage objective and move toward its marker.
2. Explore and collect equipment or supplies.
3. Avoid or fight opponents using movement, dodging, and attacks.
4. Manage health, water, food, and stamina.
5. Complete the objective, earn a reward, and unlock the next environment.
6. Reach the ending, or lose and restart.

## 3. Controls
| Input | Action |
|---|---|
| Arrow keys | Move |
| Shift | Sprint |
| Space | Jump |
| F | Dodge |
| Interact key | Use nearby objects / collect supplies **[VERIFY exact key and show it on screen]** |
| Left click | Strike |
| V | Change camera |
| Esc | Pause |

Onboarding goals: one obvious Play button, a short control card, an objective line with distance (e.g. "Supply crate — 4 m"), and a contextual pickup prompt. I added the distance and prompt because I did not know which key collected supplies (P11, P14).

## 4. Reward, Damage and End
- **Reward:** useful equipment, surviving, completing objectives, and access to the next environment. In the meadow, a weapon at a supply crate is the objective.
- **Damage:** rivals threaten health. Water, food, and stamina meters add survival pressure. Hits should show a visible reaction and play a fitting sound.
- **End:** completing an objective leads to a stage-complete screen with a reward and a Continue action. Depleted health leads to a game-over screen with Restart. **[VERIFY exact win/lose conditions and balance.]**

## 5. Progression
| Stage | What I do | Main threat | Movement |
|---|---|---|---|
| 1. Training Meadow / Forest | Learn controls, collect a weapon | Ground-based rivals | Walk, run, jump, dodge |
| 2. Sea **[VERIFY]** | Reach the objective in open water | Sharks | Swimming: body horizontal, legs trailing, alternating arm strokes (P17) |
| 3. Sky **[VERIFY]** | Reach the objective in the air | Eagles | Real flying/gliding mode (P16) |
| 4+. Further stages | New environment each time | Hazards that fit it | A new movement challenge |

Every stage keeps the same objective-and-reward loop, but the verb changes (walk, swim, fly) and so does the enemy.

## 6. Art and sound direction
**Target:** realistic 3D environments and characters, coherent lighting, natural walking/running/climbing/swimming/flying animation, readable silhouettes, and a distinct atmosphere per stage (P05, P06, P12).

**Reality check:** the meadow screenshot is stylized and low-poly (P11). It does not meet my photorealism target. I am recording that gap here instead of hiding it.

**Sound:** wind and wildlife outdoors; a distinct strike/hit sound in combat; surf, bubbles, and strokes at sea; stronger whistling wind in flight (P18, P19). Sounds were generated with ElevenLabs (P20). **[ADD: list of final clips and confirm each is in the build.]**

## 7. UX flow
1. Title screen with one clear Play action (P04).
2. Plain-language controls and objective.
3. HUD: survival meters, objective, distance, interaction prompt.
4. Stage-complete screen: what I earned and how to continue.
5. Game-over screen with Restart.

## 8. What changed since the pitch, and why
| Change | Why | Archive |
|---|---|---|
| Forest survival-combat prototype became a multi-environment adventure | Early build felt like one scene; I wanted each stage to feel new | P13, P16 |
| Sea/sky use swimming/flying and sharks/eagles, not wolves in new scenery | A reskin did not change what the player does | P16, P17 |
| Added objective distance and a pickup prompt | I could not tell how to collect supplies or deal damage | P11, P14 |
| Title screen cut to one Play action; plain-language instructions | First minute was confusing | P04 |
| Art target moved from low-poly to photorealistic | Low-poly did not match my vision | P05, P12 |
| Stage-specific audio | Sound should communicate both action and setting | P18, P19 |
| Cut or unverified: tree climbing, multiplayer | Requested but not confirmed in the build | P06 |

**Build status to confirm before submission:** engine of the final build (I used Unreal during development, but later asked for a non-Unreal download, P10, P20); whether sea, sky, audio, and the restart loop work end to end; whether the `weatherDelta` startup error is fixed (P15).

---

# Part 2: Human Reflections

*The question: what did the AI do, and what did I do?*

## Human First: what I decided
- **The game and its identity.** I chose a survival adventure with clear objectives, opponents, and progression (P01).
- **Stages that change play.** I decided the sea means swimming with sharks and the sky means flying among eagles, and I rejected the wolf reskin (P13, P16). This was my design decision; the AI had not proposed it.
- **The look and feel.** I set the target: realistic 3D, natural movement, matching sound (P05, P12, P18).
- **The first minute.** I asked for fewer title options and no jargon (P04).

### Tool chain and why
| Craft | Tool | Why | Status |
|---|---|---|---|
| Design iteration, code, UI | ChatGPT/Codex | Fast at turning my feedback into changes | Used throughout |
| Sound | ElevenLabs | Generate stage-specific effects and ambience | Used (P20); **[ADD exact prompts/clips]** |
| Engine | Unreal Engine | Used during development | Final-build engine **[VERIFY]** |
| 3D assets | Fab (free packs) | Explored a European beech and character models | Approved only for free licenses; download/integration **not verified** (P07) |
| Trailer and showcase | ChatGPT/Codex | README, slides, trailer brief | P21–P23 |

**Tried and dropped / reconsidered:** low-poly look (P05); a non-Unreal download request (P10); Fab assets (not confirmed integrated, P07).

## AI in the Middle: what the AI did
ChatGPT/Codex took my descriptions, screenshots, and error messages and turned them into implementation changes, UI text, and documentation. It was fast at iterating on UI, mechanics, and packaging. I did not hand it a finished spec; the game came out of many rounds of my feedback.

### Three problems I solved with AI
1. **Confusing supplies and combat (P11, P14).** I said I did not know what key collected supplies or how attacks hurt enemies. That vague feedback produced vague results; once I attached a screenshot and described the exact confusing moment, the fix became concrete: objective distance and a contextual prompt.
2. **Levels that felt like reskins (P13, P16, P17).** My first request was general. When I specified "swimming," "legs behind you, hands move," and "eagle, fly in the sky," the AI had something to build. Tying each stage's movement to its hazard solved the sameness.
3. **Startup error (P15).** I pasted `Identifier 'weatherDelta' has already been declared (line 92)`. The exact error text gave a specific bug to diagnose. I still need to launch the final build to confirm it is fixed.

## Human Last: how I judged and owned the result
I judged each build against the experience I wanted and rejected what felt low-poly, floaty, confusing, or too similar between stages (P05, P11, P13). The meadow screenshot shows visible progress and the remaining distance from my photorealistic target. A claim from the AI that a feature works is not proof; I own the final decisions and the verification. For that reason this report marks every unconfirmed feature.

## What I learned about AI
**Good at:**
- Turning concrete observations (screenshot, error text, "I don't know which key") into specific changes.
- Rapid iteration on UI, mechanics, and packaging.
- Drafting documentation and showcase material from my notes.

**Not good at:**
- Judging whether the game is fun, whether motion looks natural, or whether the art is truly photorealistic. I had to judge those by playing.
- Telling me what was actually finished. It could say a feature existed when I could not see it (P11: "implement what you said you will").
- Vague prompts ("make it better") gave vague results; specific ones (P16, P17) worked.

**Lesson for next time:** log prompts as I go, play the build after every change, and verify claims before writing them down.

## Contribution statement
I worked solo. AI contributed suggestions and generated or edited project material. I set the direction, wrote the prompts, judged and rejected results, and own the submission.

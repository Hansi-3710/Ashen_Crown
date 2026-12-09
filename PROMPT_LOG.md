# ASHEN CROWN — Prompt Archive

**Who:** Hansini Podila (solo; every entry is me)  
**Prepared:** December 9, 2026

---

## ★ Starred prompts (and why they worked)

### ★ P16 — Make sea and sky play differently
- **Est. date:** Dec 2, 2026 · **Who:** Hansini · **Tool:** ChatGPT/Codex
- **Wanted:** Water and air levels that play differently from the forest.
- **Prompt:** "in water they should be like sharks and we should be swimming ... in sky a eagle ... make it better like fly in the sky ... instead of wolves."
- **Came back:** A clearer brief: each environment gets its own movement and its own threat. Final implementation **not verified**.
- **Decision:** Kept as the progression rule. Rejected the wolf reskin.
- **Why it worked:** it named the verb (swim, fly) and the enemy (shark, eagle), so the AI could not just change the scenery.
- **Bad vs better:** *Bad (earlier, P13):* "level 2 should be water." *Better (this one):* names movement and enemy.

### ★ P17 — Specify the swimming motion
- **Est. date:** Dec 3, 2026 · **Tool:** ChatGPT/Codex
- **Wanted:** A body pose and limb motion that reads as swimming.
- **Prompt:** "the legs are behind you and your hands move so make it better."
- **Came back:** Posture and arm action became explicit animation requirements. Visual result **not verified**.
- **Decision:** Kept as requirements.
- **Why it worked:** it described what I could see was wrong in the body, not just "make it better."
- **Bad vs better:** *Bad:* "swimming looks bad." *Better:* "legs trail behind, arms alternate."

### ★ P14 — Make the supply interaction clear
- **Est. date:** Dec 2, 2026 · **Tool:** ChatGPT/Codex
- **Wanted:** An obvious objective distance and an obvious key for collecting supplies.
- **Prompt (summary):** I asked for more opponents, a distance like "4 m" to the objective, and a clear instruction for collecting a supply.
- **Came back:** Objective distance and a contextual prompt became UX requirements.
- **Decision:** Kept. I did not know what to press at the crate.
- **Why it worked:** it described my own confusion at one specific moment (with the screenshot from P11).

### ★ P15 — Fix the startup error
- **Est. date:** Dec 2, 2026 · **Tool:** ChatGPT/Codex
- **Wanted:** Get the game to start.
- **Prompt:** pasted `Identifier 'weatherDelta' has already been declared (line 92)`
- **Came back:** A specific duplicate-declaration bug to fix. **Not verified** until I launch the final build.
- **Why it worked:** exact error text beats "it doesn't work" (compare P03).
- **Bad vs better:** *Bad (P03):* "the standalone game isn't working." *Better:* the pasted error with line number.

### ★ P05 — Reject low-poly, set the visual target
- **Est. date:** Nov 30, 2026 · **Tool:** ChatGPT/Codex (with reference images)
- **Wanted:** Photorealistic 3D characters and atmospheric scenes.
- **Prompt:** "I don't want low poly i want highly visual caharcaters and scenes."
- **Came back:** A more realistic art target. My meadow screenshot (P11) still looks stylized.
- **Decision:** Kept photorealism as the target, and I record the gap honestly in REPORT.md.
- **Why it worked:** it said what I did not want, and reference images showed what I did.

---

## Chronological entries

### Sprint 1: Build (Nov 29 – Dec 3, estimated)

**P01 · Nov 29 · ChatGPT/Codex.** *Wanted:* a game based on my spec. *Prompt:* "create a downloadable game based on this exact document to even the smallest of details." *Came back:* a first attempt at a complete game. *Decision:* judged it against what I could see in the build.

**P02 · Nov 29 · ChatGPT/Codex.** *Wanted:* a complete download. *Prompt:* "I want the entire game downloadable with the requirements in the doc to the smallest of details." *Came back:* a build; completeness **not verified**. *Decision:* kept the expectation of a playable deliverable.

**P03 · Nov 29 · ChatGPT/Codex. FAILURE.** *Wanted:* visuals and a working launch. *Prompt:* "there is no visuals in my thing that i wanted and also the standalone game isnt working." *Came back:* no usable fix I could confirm. *Decision:* this prompt was too vague (no error text). I split art and launch reliability into separate problems and later sent exact errors (P15).

**P04 · Nov 29 · ChatGPT/Codex.** *Wanted:* a simpler start and clearer language. *Prompt (summary):* 3D visuals, easy instructions, fewer title-screen choices, no "AI words." *Came back:* a simpler first screen goal. *Decision:* kept one Play button and plain-language instructions.

**P05 ★ · Nov 30** — see above.

**P06 · Nov 30 · ChatGPT/Codex.** *Wanted:* more movement and play modes. *Prompt (summary):* photorealistic 3D, character perspective, tree climbing, multiplayer. *Came back:* requests recorded. *Decision:* recorded as scope. **Not verified; likely cut** (see REPORT.md).

**P07 · Nov 30 · Fab / ChatGPT.** *Wanted:* realistic trees. *Prompt:* shared a Fab European Beech search link and reference images. *Came back:* an asset direction. *Decision:* approved free packs if the license allowed. **Download and integration not verified.**

**P08 · Nov 30 · ChatGPT/Codex.** *Wanted:* a complete game with no setup from me. *Prompt (summary):* complete it autonomously with visuals like my attached examples. *Decision:* clarified the atmospheric look.

**P09 · Dec 1 · ChatGPT/Codex.** *Wanted:* a full, finished loop. *Prompt:* "can you make it fully playable" and "make it so it is completely done." *Came back:* an updated build; **completion not verified**. *Decision:* I expected a full loop, not a title screen.

**P10 · Dec 1 · ChatGPT/Codex.** *Wanted:* a self-contained download. *Prompt:* "Dont do it witth unreal just give me somwthing to download and it should be the final project with everything visually and sound correct." *Decision:* later I corrected my record to include Unreal, so **the final build's engine needs checking**. I am keeping this contradiction in the log.

**P11 · Dec 1 · ChatGPT/Codex. FAILURE (promises vs reality).** *Wanted:* what I was told would be there. *Prompt:* "what i still see inside pls implement what you sia you will," with a screenshot. *Came back:* the screenshot showed the meadow, HUD, objective, rivals, and controls, but low-poly and with a confusing objective. *Decision:* used it as evidence; led to P14.

**P12 · Dec 1 · ChatGPT/Codex.** *Wanted:* the realistic look again. *Prompt:* "make it fully modeled photorealistic 3d." *Decision:* kept comparing against realistic references.

**P13 · Dec 2 · ChatGPT/Codex.** *Wanted:* distinct levels. *Prompt (summary):* level 2 water, level 3 air, later stages other environments. *Came back:* environment variety, but not different gameplay. *Decision:* too general; sharpened in P16.

**P14 ★ · Dec 2** — see above.

**P15 ★ · Dec 2** — see above.

**P16 ★ · Dec 2** — see above.

**P17 ★ · Dec 3** — see above. (Prompt summary: a realistic sea, moving arms, legs trailing.)

**P18 · Dec 3 · ChatGPT/Codex.** *Wanted:* stronger sound. *Prompt (summary):* whistling wind, strike sounds on attacks, water/swimming sounds. *Decision:* sound should communicate both action and setting. Final audio **not verified**.

**P19 · Dec 3 · ChatGPT/Codex.** *Wanted:* stage-appropriate audio. *Prompt:* "add good audio to all levels suitable to each level." *Decision:* kept per-stage ambience and effects as a requirement.

**P20 · Dec 3 · ElevenLabs / Unreal Engine.** *Wanted:* generated sound effects and a record of my tool chain. *Prompt/history:* my later correction: "Also add eleven labs for sounds and also unreal." *Came back:* sound clips from ElevenLabs. *Decision:* added both tools to the record. **[ADD: exact ElevenLabs prompts, clip names, and my Unreal workflow from my own history.]** I will not invent these.

### Sprint 2: Showcase and write-up (Dec 5 – Dec 9, estimated)

**P21 · Dec 5 · ChatGPT/Codex.** *Wanted:* showcase materials. *Prompt (summary):* README, GitHub-ready content, slides, public play access, professional trailer. *Decision:* clarified I am solo (Hansini Podila) and want reflections in first person ("I").

**P22 · Dec 5 · ChatGPT/Codex.** *Wanted:* a different trailer. *Prompt:* "the trailer shouldn't show actual play just a tariler pls." *Decision:* cinematic promo with no gameplay footage.

**P23 · Dec 5 · ChatGPT/Codex.** *Wanted:* a more professional trailer. *Prompt (summary):* 30 seconds, better wolf howl, cinematic action, YouTube reference. *Decision:* set pacing, tone, and sound.

**P24 · Dec 9 · ChatGPT/Codex.** *Wanted:* a presentation format as reference. *Prompt:* attached `ghost-pumpkin-patch-presentation.pptx`; asked for its structure only and a GitHub-ready ZIP. *Decision:* adapt the format to ASHEN CROWN, do not copy the subject.

**P25 · Dec 9 · ChatGPT/Codex.** *Wanted:* the write-up deliverables. *Prompt:* supplied the Capstone report and prompt-archive rubric. *Decision:* asked for REPORT.md and PROMPT_LOG.md.

**P26 · Dec 9 · ChatGPT/Codex.** *Wanted:* a usable file format. *Prompt:* "give it to me to like a pdf/doc." *Decision:* delivered as repo-ready Markdown.

---

## Chains where prompts improved
- **Levels:** P13 ("level 2 water") → P16 (swim + sharks, fly + eagles) → P17 (exact swimming pose). Each step added a concrete detail.
- **Launch problems:** P03 ("isn't working") → P15 (exact error with line number).
- **Visuals:** P03 ("no visuals") → P05 (not low-poly, with references) → P12 ("fully modeled photorealistic 3d").
- **Clarity:** P04 (fewer options) → P14 (objective distance, pickup prompt).

## Failures I kept
P03 (vague launch complaint), P05/P11 (low-poly result vs my target), P10 (engine contradiction), P13 (too-general level request).

## Gaps to fill from my own records
- Real dates and timestamps for every entry.
- Exact ElevenLabs prompts and clips (P20); Unreal workflow.
- Whether Fab assets were actually imported (P07).
- Outcome of a launch test after P15.

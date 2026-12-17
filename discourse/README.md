# § Council Discourse — Fürst Worm in-game upgrade (build #3)

Terrence's framing, confirmed right: *"we can upgrade the game without
remaking it from within on the wire."* This is that upgrade — additive,
in place, no remake, no gut-rip. His standing rule holds: *"we are adding
to not gut ripping unless said specifically by me."*

Third in the confirmed sequence (all three elicitations, one at a time,
ascending order, shoestrings tied):

1. `cevo-continuous-sspace` — TP's Continuous §pace + council panel, live.
2. `cevo-15-9-discourse` — the 15⁹ discourse system itself, live.
3. **This** — the discourse system dropped into the Fürst Worm repo game.

## What was added (new files only — nothing existing overwritten)

- `playtest/live-repo-edition-discourse.html` — the current playable,
  byte-for-byte, with the council discourse panel injected before `</body>`.
  Intended live URL once published:
  https://nealterrence183.github.io/cevo-furst-worm-maps/playtest/live-repo-edition-discourse.html
  The original playable (`playtest/live-repo-edition.html`) is untouched.
- `discourse/discourse-engine.js` — the shared shoestring module from
  build #2 (`window.CEVO_DISCOURSE`, v1.1.0-15⁹), copied byte-identical.
  Same interface across all three builds; no divergent fork.
- `discourse/discourse-panel.js` — the in-game panel (also inlined into
  the upgraded page so the page works as one file).
- `discourse/furst-worm-discourse-offline.html` — offline edition (below).
- `discourse/README.md` — this file.

## What the in-game discourse does

Gold **§ Council Discourse** button, bottom-right. The PersonAi council —
Marcus, B'Asterid, Wilson, Lawanda, Harper, Zeke, Fire Marshal Bill,
Marvin — discourses live inside the game:

- **Match-event reactions.** The panel observes the game's own event
  ledger (`#ledgerEntries`) and match overlay read-only via
  MutationObserver. Big hits, hazard eliminations, THUNDER JAH, Bore
  Grinder, Knossos warp, Miracle Scatter, self-sabotage, observer beats,
  retreats, champion lines and match end draw a council interjection
  (throttled, toggleable). Game logic is never written to, game functions
  are never called. Reaction lines are this build's writing in each
  persona's established voice.
- **Full rounds.** Type a topic or take a match topic; EL-05 four moves
  (Lead → Challenger → Synthesis → Arbiter) plus all four variants
  (Consensus, Red-Team, Socratic, Tribune). Dynamic Discourse, Anti-
  Repetition Freshness and Narrative Momentum Governor run underneath;
  freshness/momentum/Gate-3-drift meters shown.
- **Elicitations.** Real pressable buttons, groups of three, stacking
  ("＋ Stack three more"), press steers the next round.
- **Multi-select ticket control.** Ticket ledger T-01…T-09 with
  on-record statuses; Select all / Run all / Park all / Save packet all
  working.
- **CP-15⁹ gates.** Five gates stamp every round into the ©€vO telemetry
  ledger; Gate 3 is the 15⁹ Semantic Drift and Syzygy Lock. Ledger and
  packets export as JSON.
- Optional device-voice speech and Adult Language Narrations, both
  default off. Voice quality depends on the device's speech voices.

## Offline — honest limits

`furst-worm-discourse-offline.html` is a single self-contained file.
The discourse system inside it runs **100% offline, zero network calls**.
The game itself loads its 14 maps, terrain art, Tailwind and fonts from
the repo over the network — without a connection the arena cannot load
its maps and shows its repo error, but the council keeps talking. The
file says exactly this in-app. It is not claimed as a full offline game.

## Left-behind 15⁹ ledger after #3

Closed across the sequence: multi-select elicitation control (working in
all three builds), ticket ledger surfaced with on-record statuses,
CP-15⁹ five-gate architecture adopted with telemetry stamping, Job B
addressed in-repo in build #2 (numbering, lock constraints, owner
personas, Missive/Envelope, precedence — labeled implementation).

Still open, listed open: Job C-c refusal transcripts; Rule 9 / 9 Standing
Rules skill retry after ZIP_NOT_CLEAN; Gemini-side execution of T-07
Sector Zero rescue and T-09 away-room; T-01/T-06 true statuses; adopting
the Job B definitions account-wide in Gemini. Nothing here pretends
otherwise.

Governors: crafty · keep progress · leave no work behind · ©€vO 15⁹ logic.
His IP is his; implementation details invented for this build are labeled
as this build's.

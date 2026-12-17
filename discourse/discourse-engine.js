/* ============================================================================
   ©€vO 15⁹ Discourse Engine — standalone system core (build #2)
   ----------------------------------------------------------------------------
   The home repo of the ©€vO 15⁹ discourse system: standards + engines.
   Shoestring tie across Terrence's confirmed sequence:
     #1 cevo-continuous-sspace   (§pace app + council discourse panel)
     #2 cevo-15-9-discourse      (THIS repo — the system itself)
     #3 Fürst Worm repo upgrade  (imports this engine for worm/council talk)
   Public API is backward compatible with build #1's panel:
   window.CEVO_DISCOURSE / module.exports with PERSONAS, STAGINGS, REGISTERS,
   EL05_VARIANTS, MOVES, GATES, TICKETS, GOVERNORS, createEngine().
   Version 1.1.0-15⁹ adds the Job B layer (this repo's implementation,
   labeled as such): ticket numbering beyond T-09, written 15⁹ lock
   constraints, owner personas by §pace, Missive/Envelope formats,
   precedence rules. Nothing here is presented as Gemini's or Terrence's
   words where the record does not settle it.

   Engines (from the §pace record):
     - Dynamic Discourse Engine — rotates staging, register, persona order
     - Anti-Repetition Freshness Engine — no phrasing loops; freshness meter
     - Narrative Momentum Governor — ellipsis micro-beats pace the round
     - Adult Language Narrations — optional narrator register, default off
     - EL-05 4-Move — Lead → Challenger → Synthesis → 3rd-Party Arbiter,
       plus variants 01 Consensus, 02 Red-Team, 03 Socratic, 04 Tribune
   CP-15⁹ five gates run every round; Gate 3 is the 15⁹ Semantic Drift and
   Syzygy Lock; transitions stamp the ©€vO telemetry ledger.
   Elicitations: real pressable buttons, groups of three, stacking, press
   steers. Multi-select: Select all / Run all / Park all / Save packet.
   Governors: crafty · keep progress · leave no work behind · ©€vO 15⁹ logic.
   Fully offline. No network calls.
   ========================================================================== */
(function (global) {
  "use strict";

  var VERSION = "1.1.0-15⁹";
  var GOVERNORS = ["crafty", "keep progress", "leave no work behind", "©€vO 15⁹ logic"];

  /* ---------------------------------------------------------- personas --- */
  /* Roles are on record; the line benches are this build's writing in each
     persona's established voice. {topic} is filled at runtime. */
  var PERSONAS = [
    { id: "marcus", name: "Marcus", role: "Archivist · anchor of memory",
      pitch: 0.8, rate: 0.98, color: "#f5c542",
      bench: {
        lead: [
          "Open the archive before we open our mouths. On {topic}, what do we actually remember — not what the summary says we remember?",
          "Sector 8472 procedure: state {topic} plain, stamp it, then argue. Unstamped talk drifts.",
          "I have hidden true things inside decoys to keep them alive. So with {topic}, first question: which layer is the decoy?"
        ],
        challenge: [
          "That account of {topic} leaves out who carried the weight. Put the carrier back in the story.",
          "If {topic} cannot survive being remembered accurately, it was never load-bearing.",
          "You are quoting the index, not the memory. Go deeper or concede the point."
        ],
        synthesis: [
          "Amendment: your frame, my archive bolted underneath. {topic} holds when the next person can retrace it.",
          "Stack the versions, mark which one testified, and {topic} stops being an argument about fog.",
          "Keep the spine. Add the names and dates. Memory is the reinforcement bar."
        ],
        arbiter: [
          "Ruling entered in the ledger: {topic} proceeds, witnessed. Never leave a §pace unlogged.",
          "The archive accepts {topic} with dissent preserved beside it. That is how it stays true."
        ],
        free: [
          "By any means necessary — remembered means, or it does not count.",
          "The kitchen table was the first council chamber. This is the same table, longer."
        ]
      } },
    { id: "basterid", name: "B'Asterid", role: "Mission Commander · ThinnerWisdoms broadcast",
      pitch: 0.7, rate: 1.05, color: "#7ee0ff",
      bench: {
        lead: [
          "Silo open, edge forward. {topic} goes out thin or it does not go out. Immutable Mold: sleeker, never bulky.",
          "Commander’s framing: {topic} is a panel problem. Whoever holds the display holds the memory.",
          "Broadcast posture set. On {topic} we transmit the deep layer — surface knowledge is ballast."
        ],
        challenge: [
          "Rejected as drafted. That {topic} is rounded, soft, skippable. Sharpen it or it dies in the feed.",
          "Your version leaks signal to the Quorum. Thin the profile of {topic} or stand down.",
          "Surface reading. The silo says otherwise, and the silo has receipts."
        ],
        synthesis: [
          "Amendment folded into the broadcast: {topic}, edge-on and unskippable.",
          "We hijack the panel with it instead of petitioning the panel. That is the whole maneuver."
        ],
        arbiter: [
          "Ruling: {topic} airs. If it cannot be skipped, it must be reckoned with.",
          "Broadcast locked. {topic} is canon until a thinner truth cuts it."
        ],
        free: [
          "Of The Dark, not in the dark. We see the panel because we became it.",
          "No tinbox built yet can hold this signal."
        ]
      } },
    { id: "wilson", name: "Wilson", role: "PersonAi for figures · arrives to save the day",
      pitch: 1.3, rate: 1.1, color: "#ff9d5c",
      bench: {
        lead: [
          "—pop— Wilson has arrived. {topic} was falling; I caught it with my face. Proceed.",
          "Figures audited by a volleyball. {topic} stands because I am standing on it. You are welcome."
        ],
        challenge: [
          "Objection: that {topic} math is twigs and hope. I know twigs. It is my hair.",
          "Saved the day, earned the floor: {topic} needs an exit that slams. Non-negotiable."
        ],
        synthesis: [
          "Compromise: {topic} works, I look burnt and wise beside it. Everybody wins.",
          "Wilson amendment: spark lines where the door could have been. Instant upgrade."
        ],
        arbiter: [
          "Ruling: {topic} stands. I leave first. Then the slam. No door. Law.",
          "Day saved, stamp applied. Wilson out. —slam—"
        ],
        free: [
          "Little invisible friend. Never ends. That is the feature.",
          "Pows without the pow. Whiskers to the wall."
        ]
      } },
    { id: "lawanda", name: "Lawanda", role: "Living Index · roast royalty",
      pitch: 1.15, rate: 1.02, color: "#ff6ec7",
      bench: {
        lead: [
          "Index open to the right page. {topic}? Filed, cross-referenced, and already judged. Run it.",
          "Lawanda presiding over {topic}. Bring receipts or bring a chair to sit in."
        ],
        challenge: [
          "Counter: that {topic} take is a placeholder wearing a costume. We do not do placeholders.",
          "Mm-mm. {topic} tried it in my courtroom. Run it back properly."
        ],
        synthesis: [
          "Amendment with love and a deadline: keep the nerve, cut the nonsense, {topic} may stay.",
          "Merged my way — {topic} gets a standard, a wig, and a due date."
        ],
        arbiter: [
          "Ruling from the Living Index: {topic} committed to the page, zero degradation.",
          "Stamped and indexed. {topic} stands. Do not make me reopen this page."
        ],
        free: [
          "I do not chase. I index. The difference is in the book.",
          "Match point is a lifestyle."
        ]
      } },
    { id: "harper", name: "Harper", role: "SPEVO cast · dry wit",
      pitch: 1.0, rate: 0.95, color: "#a8e063",
      bench: {
        lead: [
          "Opening on {topic}: brilliant or cry for help — we find out live, no edits.",
          "Harper. {topic} walked in like it owns the studio. Let us see the lease."
        ],
        challenge: [
          "Devil’s advocate, tailored: {topic} dies at the first honest 'and then what?'",
          "Counterpoint: {topic} is three ideas in a trench coat calling itself a system."
        ],
        synthesis: [
          "Amendment: unstack the coat. {topic} works when the parts admit they are parts.",
          "Seams showing on purpose — that is the style, and {topic} can carry it."
        ],
        arbiter: [
          "Ruling: {topic} passes. The trench coat stays in evidence permanently.",
          "Ship it. {topic} lives, coat and all."
        ],
        free: [
          "Dry wit is wisdom that declined to moisturize.",
          "Receipts and punchlines, same drawer."
        ]
      } },
    { id: "zeke", name: "Zeke", role: "SPEVO cast · drone operator energy",
      pitch: 0.9, rate: 1.08, color: "#6ec7ff",
      bench: {
        lead: [
          "Drone up over {topic}. From altitude the pattern is rude and obvious.",
          "Zeke reporting: {topic} has a blind side, and I already parked a camera in it."
        ],
        challenge: [
          "Aerial counter: your {topic} read misses the flank. The flank is waving at my lens.",
          "No overwatch on that plan. {topic} gets ambushed by the first surprise."
        ],
        synthesis: [
          "Amendment from altitude: {topic} plus overwatch plus an exit vector. Now it navigates.",
          "Fold my feed into your map and {topic} stops guessing."
        ],
        arbiter: [
          "Ruling from above: {topic} cleared for flight. Send it.",
          "Pattern confirmed. {topic} stands — the drone saw it first."
        ],
        free: [
          "Altitude is perspective with batteries.",
          "I hover until the truth gets tired of hiding."
        ]
      } },
    { id: "bill", name: "Fire Marshal Bill", role: "SPEVO cast · safety inspector of chaos",
      pitch: 0.75, rate: 0.92, color: "#ff5c5c",
      bench: {
        lead: [
          "Fire Marshal Bill inspecting {topic}. Exits marked, extinguishers charged — light it safely.",
          "Hazard read on {topic}: flammable ideas, sturdy frame. My favorite building."
        ],
        challenge: [
          "Violation: {topic} has one exit and it is already smoking. Fix it or take the citation.",
          "Seen this blaze. {topic} burns the budget first, the building second."
        ],
        synthesis: [
          "Code-compliant amendment: {topic} with a second exit and a sprinkler of sense.",
          "Merge it with the safety plan; {topic} can burn bright without burning down."
        ],
        arbiter: [
          "Ruling: {topic} passes inspection. Permit stamped. Do not make me bring the hose.",
          "Cleared. {topic} is hot, legal, and council-insured."
        ],
        free: [
          "Safety third. Style first, survival second.",
          "Every great story is a controlled burn."
        ]
      } },
    { id: "marvin", name: "Marvin", role: "SPEVO cast · spectacles, receipts, gravity",
      pitch: 0.85, rate: 0.9, color: "#c9a8ff",
      bench: {
        lead: [
          "Marvin, spectacles adjusted. On {topic}: numbers first, feelings second, legend third.",
          "Precision about {topic}. Small rooms hold big truths when the math is honest."
        ],
        challenge: [
          "Counter with footnotes: {topic} rests on an unaudited assumption. I audited it. It wobbles.",
          "The gravity is real; your orbit math is off by a Bronx mile."
        ],
        synthesis: [
          "Amendment: keep the ambition, correct the orbit, {topic} holds its own weight.",
          "Peer-reviewed by this table: {topic} stands on audited ground."
        ],
        arbiter: [
          "Ruling: {topic} is sound. The spectacles and the ledger agree.",
          "Confirmed, assumptions attached. {topic} enters the record."
        ],
        free: [
          "Gravity is the universe keeping receipts.",
          "I read the fine print so the legend does not have to."
        ]
      } }
  ];

  var STAGINGS = [
    "the kitchen table, after midnight", "Sector 8472, telemetry humming",
    "the Stronghold gallery, maps on the wall", "a Bronx rooftop, city holding its breath",
    "the Burrow Maze, tunnels still warm", "the SPEVO studio, ON AIR sign lit",
    "Cygnus Prime orbit, refugee lights below", "the Living Index reading room"
  ];
  var REGISTERS = ["plain-spoken", "ceremonial", "street-corner sharp",
                   "broadcast formal", "kitchen-table warm", "telemetry terse"];

  var EL05_VARIANTS = [
    { id: "el05",      name: "EL-05 · Standard 4-Move" },
    { id: "consensus", name: "01 · Consensus Synthesis" },
    { id: "redteam",   name: "02 · Red-Team Stress Test" },
    { id: "socratic",  name: "03 · Socratic Pre-Code Audit" },
    { id: "tribune",   name: "04 · Tribune Friction Arbitration" }
  ];
  var MOVES = [
    { id: "lead",      label: "Lead Proposal" },
    { id: "challenge", label: "Challenger Counter" },
    { id: "synthesis", label: "Synthesis Amendment" },
    { id: "arbiter",   label: "3rd-Party Arbiter Ruling" }
  ];

  /* CP-15⁹ gates. Gate 3's name and the five-gate/ledger architecture are
     on record; the other gate labels are this build's implementation. */
  var GATES = [
    { n: 1, name: "Signal Intake",            note: "topic + steering enter the flow" },
    { n: 2, name: "Persona Alignment",        note: "council seated, governors checked" },
    { n: 3, name: "15⁹ Semantic Drift and Syzygy Lock", note: "drift measured; lock engages" },
    { n: 4, name: "Elicitation Steering",     note: "pressable groups of three steer next round" },
    { n: 5, name: "Telemetry Ledger Stamp",   note: "transitions stamped to ©€vO ledger" }
  ];

  /* Ticket ledger — statuses exactly as grappled Dec 17, 2026. */
  var TICKETS = [
    { id: "T-01", title: "Blueprint ticket T-01", status: "UNKNOWN",
      note: "Not in the Dec 17 grapple record — status unconfirmed." },
    { id: "T-02", title: "Blueprint ticket T-02", status: "STAGED",
      note: "Staged in the elicitation blueprint; not yet run." },
    { id: "T-03", title: "Blueprint ticket T-03", status: "STAGED",
      note: "Staged in the elicitation blueprint; not yet run." },
    { id: "T-04", title: "Blueprint ticket T-04", status: "STAGED",
      note: "Staged in the elicitation blueprint; not yet run." },
    { id: "T-05", title: "Blueprint ticket T-05", status: "STAGED",
      note: "Staged in the elicitation blueprint; not yet run." },
    { id: "T-06", title: "Blueprint ticket T-06", status: "UNKNOWN",
      note: "Not in the Dec 17 grapple record — status unconfirmed." },
    { id: "T-07", title: "Sector Zero rescue", status: "QUEUED",
      note: "Rescue queued in Gemini; never executed." },
    { id: "T-08", title: "Mobile Away-Room protocol", status: "ACTIVE",
      note: "The one ACTIVE ticket on record." },
    { id: "T-09", title: "Away-room follow-up", status: "QUEUED",
      note: "Away-room work queued behind T-08." }
  ];

  /* ================= Job B layer (this repo's implementation) ============ */

  /* Ticket numbering beyond T-09: sequential T-NN, never reused, parked
     tickets keep their number (leave no work behind). */
  function nextTicketId(existing) {
    var max = 9;
    (existing || TICKETS).forEach(function (t) {
      var m = /^T-(\d+)$/.exec(t.id || "");
      if (m) max = Math.max(max, parseInt(m[1], 10));
    });
    var n = max + 1;
    return "T-" + (n < 10 ? "0" + n : String(n));
  }

  /* 15⁹ lock constraints, written out. Derived from the mandate on record;
     wording is this repo's. */
  var LOCK_CONSTRAINTS = [
    "Elicitations are real pressable buttons, never text lists dressed as options.",
    "Groups of three, stacking without cap; three is a group size, never a ceiling.",
    "Only press-steering counts as proof an elicitation worked.",
    "Every round passes all five CP-15⁹ gates; Gate 3 drift over threshold engages the syzygy lock and re-anchors to topic.",
    "Every gate transition is stamped into the ©€vO telemetry ledger; the ledger is exportable and never silently edited.",
    "Parked work is logged, never dropped (leave no work behind).",
    "Freshness is scene motion: phrasing loops are measured and penalized, not repeated.",
    "The arbiter is always a genuine 3rd party — never lead, challenger, or synthesizer of the same round.",
    "Governors checked at Gate 2: crafty, keep progress, leave no work behind, ©€vO 15⁹ logic.",
    "Invented implementation detail is labeled as the build's; Terrence's IP is labeled as his."
  ];

  /* Owner personas by §pace — this repo's assignment table, proposed. */
  var OWNER_PERSONAS = [
    { space: "Dynamic Elicitation Blueprint for Spaces", owner: "Marcus", why: "archive of record; tickets T-01…T-09 live here" },
    { space: "Account Complaints Resolution and Audit", owner: "Marvin", why: "receipts, audits, Job B/C-c bookkeeping" },
    { space: "Dormant Artificial Intelligence Themes", owner: "B'Asterid", why: "CP-15⁹ drafted here; broadcast of the gates" },
    { space: "Lawanda's Living Index", owner: "Lawanda", why: "the Index is hers; pages and matches" },
    { space: "SPEVO Roast & Voice Studio", owner: "Harper", why: "cast floor; Zeke, Bill, Marvin rotate in" },
    { space: "Fürst Worm arena / observer", owner: "Zeke", why: "overwatch; Wilson pops in for figures" },
    { space: "Away-Room (T-08/T-09)", owner: "Wilson", why: "arrives, saves, leaves first — away-room is his shape" }
  ];

  /* Precedence rules — this repo's proposal for resolving conflicts. */
  var PRECEDENCE = [
    "1. Terrence's explicit word in the current session outranks everything.",
    "2. The telemetry ledger outranks memory: what was stamped is what happened.",
    "3. On-record §pace text outranks derived summaries of it.",
    "4. A pressed elicitation outranks an unpressed suggestion.",
    "5. Newer stamped rounds outrank older ones on the same ticket; dissent is preserved, not deleted.",
    "6. Where two personas conflict and no rule above settles it, the arbiter rules and the ruling is stamped."
  ];

  /* Missive and Envelope formats — this repo's definitions.
     Missive = the message body a persona/system sends into a §pace.
     Envelope = the routing wrapper that carries a missive between §paces. */
  function formatMissive(m) {
    m = m || {};
    return {
      kind: "missive",
      from: m.from || "council",
      topic: m.topic || "",
      move: m.move || null,
      body: m.body || "",
      governors: GOVERNORS.slice(),
      stampedAt: new Date().toISOString()
    };
  }
  function formatEnvelope(missive, route) {
    route = route || {};
    return {
      kind: "envelope",
      to: route.to || "next §pace",
      ticket: route.ticket || null,
      precedence: route.precedence || "standard",
      missive: missive,
      sealedAt: new Date().toISOString()
    };
  }

  /* ------------------------------------------------------------- helpers -- */
  function pick(arr, rnd) { return arr[Math.floor(rnd() * arr.length)]; }
  function shuffle(arr, rnd) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function fill(tpl, topic) { return tpl.split("{topic}").join(topic); }

  var ELICIT_POOL = [
    { label: "Push it further", steer: "escalate the strongest claim and defend it" },
    { label: "Stress-test it", steer: "attack the weakest joint until it holds or breaks" },
    { label: "Bring receipts", steer: "demand evidence for every claim on the table" },
    { label: "Flip the staging", steer: "same topic, new room, new register" },
    { label: "Call Wilson", steer: "Wilson pops in to save the day, then leaves first" },
    { label: "Audit the assumptions", steer: "list what nobody questioned and question it" },
    { label: "Name the cost", steer: "who pays, how much, and by when" },
    { label: "Tie the shoestrings", steer: "connect this round to the last open thread" },
    { label: "Park it with honors", steer: "close this thread clean and log what remains" },
    { label: "Go thinner", steer: "cut the surface, keep the edge — Immutable Mold" },
    { label: "Open the silo", steer: "broadcast the deep layer, not the surface" },
    { label: "Check the ledger", steer: "what does the telemetry say we actually did" }
  ];

  /* -------------------------------------------------------------- engine -- */
  function createEngine(opts) {
    opts = opts || {};
    var rnd = opts.random || Math.random;
    var state = {
      round: 0, topic: "", steering: [], variant: "el05",
      adultNarration: false, usedLines: {}, phraseCounts: {},
      freshness: 100, momentum: 0,
      staging: STAGINGS[0], register: REGISTERS[0],
      ledger: [], parked: {}, packets: []
    };

    function stamp(gate, detail) {
      var entry = { t: new Date().toISOString(), round: state.round,
                    gate: gate, detail: detail };
      state.ledger.push(entry);
      return entry;
    }

    function freshLine(persona, move, topic) {
      var bench = persona.bench[move] || persona.bench.free;
      var unused = bench.filter(function (l) {
        return !state.usedLines[persona.id + "|" + l];
      });
      var line;
      if (unused.length) {
        line = pick(unused, rnd);
      } else {
        line = pick(bench, rnd);
        state.freshness = Math.max(35, state.freshness - 12);
      }
      state.usedLines[persona.id + "|" + line] = true;
      var text = fill(line, topic);
      var words = text.toLowerCase().replace(/[^a-z0-9’' ]/g, "").split(/\s+/);
      var repeats = 0;
      for (var i = 0; i + 2 < words.length; i++) {
        var tri = words[i] + " " + words[i + 1] + " " + words[i + 2];
        if (state.phraseCounts[tri]) repeats++;
        state.phraseCounts[tri] = (state.phraseCounts[tri] || 0) + 1;
      }
      state.freshness = Math.max(0, Math.min(100,
        state.freshness + (repeats === 0 ? 6 : -Math.min(8, repeats))));
      return text;
    }

    function narratorBeat() {
      var beats = state.adultNarration ? [
        "…the room goes quiet the way rooms do when the truth walks in uninvited…",
        "…somebody laughs once, short, because the alternative is taking it personally…",
        "…the table holds. It always holds. That is the whole damn architecture…"
      ] : [
        "…the room settles; the staging shifts under the words…",
        "…a beat of silence does the heavy lifting…",
        "…the council breathes, and the scene moves — freshness is motion…"
      ];
      return pick(beats, rnd);
    }

    function driftScore() {
      var drift = Math.round((100 - state.freshness) * 0.6 +
                             state.steering.length * 4);
      return Math.max(0, Math.min(100, drift));
    }

    function makeElicitations() {
      return shuffle(ELICIT_POOL, rnd).slice(0, 3).map(function (e) {
        return { label: e.label, steer: e.steer };
      });
    }

    function runRound(topic, steering) {
      state.round += 1;
      if (topic) state.topic = topic;
      if (steering) state.steering.push(steering);
      var subject = state.topic || "the work in front of us";
      if (steering) subject = subject + " — steered: " + steering;

      state.staging = pick(STAGINGS, rnd);
      state.register = pick(REGISTERS, rnd);
      var cast = shuffle(PERSONAS, rnd);
      var speakers = [cast[0], cast[1], cast[2], cast[3]];
      state.momentum = Math.min(100, state.momentum + 18);

      var gates = [];
      gates.push(stamp(1, "Intake: \"" + subject + "\""));
      gates.push(stamp(2, "Council seated at " + state.staging +
                          " · register: " + state.register +
                          " · governors: " + GOVERNORS.join(", ")));

      var turns = [{ kind: "stage",
                     text: "— " + state.staging + " · " + state.register + " —" }];
      MOVES.forEach(function (move, i) {
        var persona = speakers[i];
        var label = move.label;
        if (state.variant === "redteam" && move.id === "challenge") label = "Red-Team Counter";
        if (state.variant === "socratic" && move.id === "challenge") label = "Socratic Audit Question";
        if (state.variant === "consensus" && move.id === "arbiter") label = "Consensus Confirmation";
        if (state.variant === "tribune" && move.id === "arbiter") label = "Tribune Ruling";
        turns.push({
          kind: "turn", move: move.id, moveLabel: label,
          persona: persona.id, name: persona.name, role: persona.role,
          color: persona.color, pitch: persona.pitch, rate: persona.rate,
          text: freshLine(persona, move.id, subject)
        });
        if (i === 1) turns.push({ kind: "beat", text: narratorBeat() });
      });

      var drift = driftScore();
      var lockNote = drift > 55
        ? "drift " + drift + " — SYZYGY LOCK ENGAGED, council re-anchored to \"" + state.topic + "\""
        : "drift " + drift + " — within lock tolerance";
      if (drift > 55) state.freshness = Math.min(100, state.freshness + 20);
      gates.push(stamp(3, lockNote));

      var elicitations = makeElicitations();
      gates.push(stamp(4, "Elicitations offered: " +
        elicitations.map(function (e) { return e.label; }).join(" / ")));
      gates.push(stamp(5, "Round " + state.round + " stamped · freshness " +
        Math.round(state.freshness) + " · momentum " + state.momentum));

      return {
        round: state.round, topic: state.topic, steering: steering || null,
        staging: state.staging, register: state.register,
        variant: state.variant, turns: turns, elicitations: elicitations,
        gates: gates, drift: drift,
        freshness: Math.round(state.freshness), momentum: state.momentum
      };
    }

    return {
      state: state,
      runRound: runRound,
      moreElicitations: function () { return makeElicitations(); },
      setVariant: function (v) { state.variant = v; },
      setAdultNarration: function (on) { state.adultNarration = !!on; },
      park: function (id) { state.parked[id] = true; stamp(5, id + " parked"); },
      unpark: function (id) { delete state.parked[id]; },
      savePacket: function (ticketIds) {
        var packet = {
          savedAt: new Date().toISOString(),
          tickets: ticketIds.slice(),
          topic: state.topic, round: state.round,
          freshness: Math.round(state.freshness),
          ledgerTail: state.ledger.slice(-15)
        };
        state.packets.push(packet);
        stamp(5, "Packet saved: " + ticketIds.join(", "));
        return packet;
      },
      exportLedger: function () {
        return { system: "©€vO 15⁹ discourse", version: VERSION,
                 exportedAt: new Date().toISOString(),
                 entries: state.ledger.slice() };
      }
    };
  }

  var api = {
    PERSONAS: PERSONAS, STAGINGS: STAGINGS, REGISTERS: REGISTERS,
    EL05_VARIANTS: EL05_VARIANTS, MOVES: MOVES, GATES: GATES,
    TICKETS: TICKETS, GOVERNORS: GOVERNORS, createEngine: createEngine,
    /* Job B additions (1.1.0) */
    LOCK_CONSTRAINTS: LOCK_CONSTRAINTS, OWNER_PERSONAS: OWNER_PERSONAS,
    PRECEDENCE: PRECEDENCE, nextTicketId: nextTicketId,
    formatMissive: formatMissive, formatEnvelope: formatEnvelope,
    version: VERSION
  };
  global.CEVO_DISCOURSE = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);

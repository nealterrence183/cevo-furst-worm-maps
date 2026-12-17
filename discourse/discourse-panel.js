/* ============================================================================
   ©€vO 15⁹ Council Discourse — Fürst Worm in-game panel (build #3)
   ----------------------------------------------------------------------------
   Additive upgrade, injected before </body> into a COPY of the playable
   (playtest/live-repo-edition-discourse.html). The existing game file and
   game logic are untouched: this panel only READS the game's DOM
   (#ledgerEntries event log, #phaseText, #turnTeamBadge, #volatilityText,
   #matchOverlay) via MutationObserver and reacts. It never writes to game
   state, never calls game functions, and makes zero network calls.

   Shoestring tie: engine is the shared module from build #2
   (cevo-15-9-discourse, window.CEVO_DISCOURSE v1.1.0-15⁹), staged beside
   this file as discourse-engine.js and inlined into the upgraded page.
   Persona roles are on record; reaction lines below are this build's
   writing in each persona's established voice, labeled as such.
   ========================================================================== */
(function () {
  "use strict";
  if (!window.CEVO_DISCOURSE) return;
  var D = window.CEVO_DISCOURSE;
  var engine = D.createEngine();

  var MATCH_TOPICS = [
    "the shot that just changed this match",
    "whether the duck's market shock is fair play or Quorum economics",
    "burrowing through the map art versus standing on it",
    "the observer director's camera choices",
    "wind, volatility, and who really controls a turn",
    "retreat timing: cowardice, craft, or 15⁹ logic",
    "the Bore Grinder as an argument-ender",
    "what the council owes the worms on the field"
  ];

  /* Match-event reactions: keyed by the game's own ledger tags.
     Lines are this build's writing; {msg} is the game's ledger text. */
  var REACTIONS = {
    IMPACT_DMG: ["Marcus", "Impact logged. The terrain remembers what the scoreboard forgets."],
    HAZARD_ELIM: ["B'Asterid", "The hazard collects its due. Nobody outruns the ledger."],
    THUNDER_JAH: ["Lawanda", "THUNDER JAH, baby! That's not weather, that's punctuation!"],
    CORNY_RELIEF: ["Marvin", "Corny Relief. Wider blast, narrower argument. Noted."],
    BORE_GRINDER: ["Zeke", "Bore Grinder through bedrock — that's a thesis with a drill bit."],
    BORE: ["Zeke", "Boring through. Slow way in, honest way through."],
    KNOSSOS_WARP: ["Marcus", "Knossos warp. The maze just rewrote its own directions."],
    MIRACLE_SCATTER: ["Harper", "Miracle Scatter! Grace, distributed at random, like it should be."],
    SELF_SABOTAGE: ["Fire Marshal Bill", "Self-sabotage! Let me show ya something — that's how matches burn down!"],
    CONFUSED: ["Wilson", "…"],
    CHAMPION: ["B'Asterid", "The Champion speaks. The council will hear the record."],
    OBSERVER: ["Marcus", "Observer beat. Entertaining to him, educational to us."],
    RETREAT: ["Marvin", "Retreat on the clock. Craft, not cowardice — check the timing."],
    TELEPORT: ["Harper", "Teleport! Now you see the worm, now the argument moved."],
    JUMP: ["Lawanda", "Up and over! Style points are still points, honey."],
    HUNT: ["Zeke", "The hunt is on. Somebody's about to learn geography."],
    TACTIC: ["Marcus", "Tactic declared. The council tracks intent, not just impact."],
    GAMBLE: ["Fire Marshal Bill", "A gamble! Let me show ya how that usually ends!"],
    FIELD_MEDIC: ["Harper", "Field medic work. Keeping the story alive, literally."],
    MALLET_STRIKE: ["Lawanda", "Mallet strike! Period. End of sentence."],
    RAIL_LANCE: ["B'Asterid", "Rail lance. Precision is its own kind of mercy."],
    PAYLOAD_LOST: ["Marvin", "Payload lost. The ledger keeps what the field drops."],
    SLOW_SMOKE: ["Wilson", "…"],
    WIND_HOLD: ["Zeke", "Wind hold. Even the air gets a vote out here."],
    MANIFEST_OK: ["Marcus", "Fourteen maps on the wire. The archive is open; let the council sit."]
  };

  /* ------------------------------------------------------------ styles --- */
  var css = document.createElement("style");
  css.textContent = [
    "#cevoDiscBtn{position:fixed;right:14px;bottom:14px;z-index:9998;background:linear-gradient(135deg,#f5c542,#b8860b);color:#141005;border:2px solid #ffe9a8;border-radius:999px;padding:10px 16px;font:800 13px/1.2 system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 24px rgba(0,0,0,.55)}",
    "#cevoDiscBtn:hover{filter:brightness(1.08)}",
    "#cevoDiscPanel{position:fixed;right:14px;bottom:64px;z-index:9999;width:min(430px,calc(100vw - 28px));max-height:min(78vh,720px);overflow-y:auto;background:#0b0d13f2;color:#e8e4d8;border:2px solid #f5c542;border-radius:16px;padding:14px;font:13px/1.45 system-ui,sans-serif;box-shadow:0 18px 50px rgba(0,0,0,.7);display:none}",
    "#cevoDiscPanel.open{display:block}",
    "#cevoDiscPanel h3{margin:0 0 2px;color:#f5c542;font-size:15px;letter-spacing:.04em}",
    "#cevoDiscPanel .sub{color:#9a958a;font-size:11px;margin-bottom:10px}",
    "#cevoDiscPanel input[type=text]{width:100%;box-sizing:border-box;background:#14161f;color:#fff;border:1px solid #3a3f52;border-radius:8px;padding:8px;margin:4px 0}",
    "#cevoDiscPanel select{background:#14161f;color:#fff;border:1px solid #3a3f52;border-radius:8px;padding:6px}",
    "#cevoDiscPanel button{background:#1c1f2b;color:#f5c542;border:1px solid #f5c54266;border-radius:999px;padding:6px 12px;margin:3px 3px 3px 0;cursor:pointer;font:700 12px system-ui,sans-serif}",
    "#cevoDiscPanel button:hover{background:#f5c542;color:#141005}",
    "#cevoDiscPanel button.primary{background:#f5c542;color:#141005}",
    "#cevoDiscFeed{margin:10px 0;display:flex;flex-direction:column;gap:8px}",
    ".cevo-turn{background:#14161f;border-left:4px solid #f5c542;border-radius:8px;padding:8px 10px}",
    ".cevo-turn .who{font-weight:800;font-size:12px}",
    ".cevo-turn .move{color:#9a958a;font-size:10px;text-transform:uppercase;letter-spacing:.08em}",
    ".cevo-stage{color:#9a958a;font-style:italic;text-align:center;font-size:12px}",
    ".cevo-react{background:#1a1408;border:1px dashed #f5c54288;border-radius:8px;padding:7px 10px;font-size:12px}",
    ".cevo-react .who{color:#f5c542;font-weight:800}",
    "#cevoDiscPanel .meters{display:flex;gap:12px;color:#9a958a;font-size:11px;flex-wrap:wrap}",
    "#cevoDiscPanel .gates{color:#7dd3fc;font-size:11px;margin-top:6px;white-space:pre-wrap}",
    "#cevoDiscPanel label.tgl{font-size:11px;color:#c9c4b8;margin-right:10px;cursor:pointer}",
    "#cevoTickets{margin:6px 0;font-size:12px}",
    "#cevoTickets label{display:block;padding:2px 0;cursor:pointer}",
    "#cevoOfflineNote{display:none;background:#2a1a05;border:1px solid #f5c542;border-radius:8px;padding:8px 10px;margin-bottom:10px;font-size:12px;color:#ffe9a8}"
  ].join("\n");
  document.head.appendChild(css);

  /* -------------------------------------------------------------- DOM ---- */
  var btn = document.createElement("button");
  btn.id = "cevoDiscBtn";
  btn.type = "button";
  btn.textContent = "§ Council Discourse";
  document.body.appendChild(btn);

  var panel = document.createElement("div");
  panel.id = "cevoDiscPanel";
  panel.innerHTML =
    '<h3>§ PersonAi Council Discourse</h3>' +
    '<div class="sub">©€vO 15⁹ · governors: ' + D.GOVERNORS.join(" · ") +
    ' · engine v' + D.version + ' · additive panel, game logic untouched</div>' +
    '<div id="cevoOfflineNote"></div>' +
    '<input type="text" id="cevoTopic" placeholder="Topic for the council…" />' +
    '<div><button type="button" class="primary" id="cevoRun">Run round</button>' +
    '<button type="button" id="cevoMatchTopic">Match topic</button>' +
    '<select id="cevoVariant"></select></div>' +
    '<div style="margin-top:6px">' +
    '<label class="tgl"><input type="checkbox" id="cevoReact" checked /> React to match events</label>' +
    '<label class="tgl"><input type="checkbox" id="cevoSpeak" /> Speak turns</label>' +
    '<label class="tgl"><input type="checkbox" id="cevoAdult" /> Adult Language Narrations</label></div>' +
    '<div id="cevoDiscFeed"></div>' +
    '<div id="cevoElicitations"></div>' +
    '<div class="meters" id="cevoMeters"></div>' +
    '<div class="gates" id="cevoGates"></div>' +
    '<h3 style="margin-top:14px;font-size:13px">Ticket ledger · multi-select</h3>' +
    '<div id="cevoTickets"></div>' +
    '<div><button type="button" id="cevoSelAll">Select all</button>' +
    '<button type="button" id="cevoRunAll">Run all</button>' +
    '<button type="button" id="cevoParkAll">Park all</button>' +
    '<button type="button" id="cevoSavePacket">Save packet</button>' +
    '<button type="button" id="cevoExport">Export telemetry ledger</button></div>' +
    '<div class="sub" id="cevoStatus" style="margin-top:8px"></div>';
  document.body.appendChild(panel);

  function $(id) { return document.getElementById(id); }
  var feed = $("cevoDiscFeed"), elicBox = $("cevoElicitations"),
      meters = $("cevoMeters"), gatesBox = $("cevoGates"),
      status = $("cevoStatus"), topicInput = $("cevoTopic");

  var variantSel = $("cevoVariant");
  D.EL05_VARIANTS.forEach(function (v) {
    var o = document.createElement("option");
    o.value = v.id; o.textContent = v.name || v.label || v.id;
    variantSel.appendChild(o);
  });
  variantSel.addEventListener("change", function () { engine.setVariant(variantSel.value); });
  $("cevoAdult").addEventListener("change", function (e) { engine.setAdultNarration(e.target.checked); });

  btn.addEventListener("click", function () { panel.classList.toggle("open"); });

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function speak(text, pitch, rate) {
    if (!$("cevoSpeak").checked || !window.speechSynthesis) return;
    var u = new SpeechSynthesisUtterance(text);
    u.pitch = pitch || 1; u.rate = rate || 1;
    window.speechSynthesis.speak(u);
  }

  function renderRound(r) {
    feed.innerHTML = "";
    r.turns.forEach(function (t) {
      var div = document.createElement("div");
      if (t.kind === "turn") {
        div.className = "cevo-turn";
        div.style.borderLeftColor = t.color;
        div.innerHTML = '<div class="who" style="color:' + esc(t.color) + '">' +
          esc(t.name) + ' <span class="move">' + esc(t.moveLabel) + " · " + esc(t.role) +
          "</span></div><div>" + esc(t.text) + "</div>";
        speak(t.name + ". " + t.text, t.pitch, t.rate);
      } else {
        div.className = "cevo-stage";
        div.textContent = t.text;
      }
      feed.appendChild(div);
    });
    meters.textContent = "Round " + r.round + " · freshness " + r.freshness +
      " · momentum " + r.momentum + " · Gate-3 drift " + r.drift +
      " · " + r.staging + " · " + r.register;
    gatesBox.textContent = r.gates.map(function (g) {
      var gate = D.GATES[g.gate - 1];
      return "Gate " + g.gate + " " + (gate ? gate.name : "") + " — " + g.detail;
    }).join("\n");
    renderElicitations(r.elicitations);
  }

  function renderElicitations(list) {
    elicBox.innerHTML = "";
    list.forEach(function (e) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = e.label;
      b.addEventListener("click", function () {
        renderRound(engine.runRound(topicInput.value || null, e.steer));
      });
      elicBox.appendChild(b);
    });
    var more = document.createElement("button");
    more.type = "button"; more.textContent = "＋ Stack three more";
    more.addEventListener("click", function () {
      engine.moreElicitations().forEach(function (e) {
        var b = document.createElement("button");
        b.type = "button"; b.textContent = e.label;
        b.addEventListener("click", function () {
          renderRound(engine.runRound(topicInput.value || null, e.steer));
        });
        elicBox.insertBefore(b, more);
      });
    });
    elicBox.appendChild(more);
  }

  $("cevoRun").addEventListener("click", function () {
    renderRound(engine.runRound(topicInput.value || MATCH_TOPICS[0]));
  });
  $("cevoMatchTopic").addEventListener("click", function () {
    topicInput.value = MATCH_TOPICS[Math.floor(Math.random() * MATCH_TOPICS.length)];
    renderRound(engine.runRound(topicInput.value));
  });

  /* ------------------------------------------------------- tickets ------- */
  var ticketBox = $("cevoTickets");
  D.TICKETS.forEach(function (t) {
    var lab = document.createElement("label");
    lab.innerHTML = '<input type="checkbox" class="cevoTicket" value="' + esc(t.id) +
      '" /> <strong>' + esc(t.id) + "</strong> " + esc(t.title) +
      ' <span style="color:#9a958a">[' + esc(t.status) + "]</span>";
    ticketBox.appendChild(lab);
  });
  function selectedTickets() {
    return Array.prototype.slice.call(ticketBox.querySelectorAll(".cevoTicket:checked"))
      .map(function (c) { return c.value; });
  }
  $("cevoSelAll").addEventListener("click", function () {
    ticketBox.querySelectorAll(".cevoTicket").forEach(function (c) { c.checked = true; });
    status.textContent = "All tickets selected.";
  });
  $("cevoRunAll").addEventListener("click", function () {
    var ids = selectedTickets();
    if (!ids.length) { status.textContent = "Select tickets first."; return; }
    var titles = D.TICKETS.filter(function (t) { return ids.indexOf(t.id) >= 0; })
      .map(function (t) { return t.id + " " + t.title; }).join("; ");
    topicInput.value = "the open tickets: " + titles;
    renderRound(engine.runRound(topicInput.value));
    status.textContent = "Ran discourse on " + ids.join(", ") + ".";
  });
  $("cevoParkAll").addEventListener("click", function () {
    var ids = selectedTickets();
    if (!ids.length) { status.textContent = "Select tickets first."; return; }
    ids.forEach(function (id) { engine.park(id); });
    status.textContent = "Parked " + ids.join(", ") + " — stamped Gate 5 in the telemetry ledger.";
  });
  $("cevoSavePacket").addEventListener("click", function () {
    var ids = selectedTickets();
    if (!ids.length) { status.textContent = "Select tickets first."; return; }
    var packet = engine.savePacket(ids);
    download("cevo-discourse-packet.json", JSON.stringify(packet, null, 2));
    status.textContent = "Packet saved for " + ids.join(", ") + ".";
  });
  $("cevoExport").addEventListener("click", function () {
    download("cevo-telemetry-ledger.json", JSON.stringify(engine.exportLedger(), null, 2));
    status.textContent = "Telemetry ledger exported (" + engine.state.ledger.length + " entries).";
  });
  function download(name, text) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "application/json" }));
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  }

  /* ------------------------------------------- match-event reactions ----- */
  /* Read-only DOM observation. The game is never written to. */
  var lastReact = 0;
  function react(tag, msg) {
    if (!$("cevoReact").checked) return;
    var r = REACTIONS[tag];
    if (!r) return;
    var now = Date.now();
    if (now - lastReact < 4000) return;
    lastReact = now;
    var div = document.createElement("div");
    div.className = "cevo-react";
    div.innerHTML = '<span class="who">' + esc(r[0]) + "</span> — " + esc(r[1]) +
      (msg ? ' <span style="color:#9a958a">[' + esc(tag) + ": " + esc(msg) + "]</span>" : "");
    feed.appendChild(div);
    while (feed.children.length > 30) feed.removeChild(feed.firstChild);
    speak(r[0] + ". " + r[1], 1, 1);
    if (!panel.classList.contains("open")) {
      btn.textContent = "§ Council Discourse •";
      setTimeout(function () { btn.textContent = "§ Council Discourse"; }, 4000);
    }
  }

  var ledgerEl = document.getElementById("ledgerEntries");
  if (ledgerEl && window.MutationObserver) {
    new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        m.addedNodes.forEach(function (node) {
          if (node.nodeType !== 1) return;
          var text = (node.textContent || "").trim();
          var match = text.match(/\[?([A-Z][A-Z_]{2,})\]?/);
          if (match) react(match[1], text.slice(0, 110));
        });
      });
    }).observe(ledgerEl, { childList: true });
  }

  /* Match end: seed a topic, one reaction. */
  var overlay = document.getElementById("matchOverlay");
  if (overlay && window.MutationObserver) {
    new MutationObserver(function () {
      if (!overlay.classList.contains("hidden")) {
        var title = document.getElementById("matchWinnerTitle");
        topicInput.value = "the result: " + (title ? title.textContent.trim() : "match over");
        react("CHAMPION", topicInput.value);
      }
    }).observe(overlay, { attributes: true, attributeFilter: ["class"] });
  }

  /* Offline notice hook: the offline edition sets window.CEVO_OFFLINE_NOTE. */
  if (window.CEVO_OFFLINE_NOTE) {
    var note = $("cevoOfflineNote");
    note.textContent = window.CEVO_OFFLINE_NOTE;
    note.style.display = "block";
  }

  status.textContent = "Council seated. Run a round, or play — the council reacts to match events.";
})();

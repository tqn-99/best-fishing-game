// MOONTOW input, sound and day loop: hold-release cast, strike on the
// dip, hold-to-reel against the tow. Shot states freeze the exact
// mid-run frames the screenshots are taken from.
let audioCtx = null;
function playTone(freq, seconds, type) {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
    osc.type = type || "sine"; osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + seconds);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(); osc.stop(audioCtx.currentTime + seconds);
  } catch (e) { /* sound is decoration */ }
}
function ringHarborBell() { playTone(880, 0.7, "triangle"); playTone(1320, 0.5, "sine"); }

let holding = false, castCharge = 0, lastTime = performance.now();
const shotState = new URLSearchParams(location.search).get("shot");
function applyShotState() {
  if (shotState === "cover") {           // legendary fight, mid-tow
    Object.assign(game, { phase: "fight", tension: 0.78, reelProgress: 0.57,
      towMeters: 38, boatX: 391, fishX: 790, fishY: 452, fishRun: 0.85 });
  } else if (shotState === "cast") {     // bobber out, bite coming
    Object.assign(game, { phase: "waiting", spot: 2, bait: 1, gear: 1,
      coins: 74, caught: 3, dayMinute: 9 * 60 + 15, bobberX: 760,
      tension: 0.1, reelProgress: 0, towMeters: 0, boatX: 300,
      message: "Bobber dipped — SPACE to strike!" });
  } else if (shotState === "shop") {     // landed, log + shop worth
    Object.assign(game, { phase: "landed", fish: FISH_SPECIES[8], fishKg: 9.8,
      tension: 0.3, reelProgress: 1, towMeters: 21, boatX: 350,
      fishX: 640, fishY: 430, coins: 276, caught: 8,
      message: "LANDED Glassfin Tuna 9.8 kg — +90 coins! S sells the bucket." });
  } else if (shotState === "night") {    // lantern pier at night
    Object.assign(game, { phase: "fight", spot: 1, fish: FISH_SPECIES[3],
      fishKg: 2.1, tension: 0.62, reelProgress: 0.34, towMeters: 12,
      boatX: 329, fishX: 820, fishY: 462, dayMinute: 21 * 60 + 8,
      message: "Lantern Eel glowing on the line — ease off on its run!" });
  }
}
applyShotState();

function pressAction() {
  if (game.phase === "ready" || game.phase === "landed" || game.phase === "snapped") {
    castCharge = 0; holding = true;
  } else if (game.phase === "bite") { strikeOnBite(); playTone(520, 0.15, "square"); }
  else if (game.phase === "fight") holding = true;
}
function releaseAction() {
  if (holding && (game.phase === "ready" || game.phase === "landed" || game.phase === "snapped")) {
    castLine(Math.min(1, 0.35 + castCharge));
    playTone(340, 0.2, "sine");
  }
  holding = false;
}
addEventListener("keydown", (e) => {
  if (e.code === "Space" && !e.repeat) { e.preventDefault(); pressAction(); }
  if (e.key >= "1" && e.key <= "6") {
    game.spot = +e.key - 1;
    game.message = "Spot: " + FISHING_SPOTS[game.spot].name + " · " +
      FISHING_SPOTS[game.spot].depth + " · " + FISHING_SPOTS[game.spot].tide;
  }
  if (e.key === "b" || e.key === "B") {
    game.bait = (game.bait + 1) % BAITS.length;
    game.message = "Bait: " + BAITS[game.bait].name + " (" + BAITS[game.bait].cost + "c)";
  }
  if (e.key === "g" || e.key === "G") {
    game.gear = (game.gear + 1) % GEAR_UPGRADES.length;
    game.message = "Gear: " + GEAR_UPGRADES[game.gear].name;
  }
  if (e.key === "s" || e.key === "S") { sellBucketAtShop(); ringHarborBell(); }
});
addEventListener("keyup", (e) => { if (e.code === "Space") releaseAction(); });
canvas.addEventListener("mousedown", pressAction);
addEventListener("mouseup", releaseAction);

function dayLoop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  const t = now / 1000;
  if (!shotState) {
    if (holding && game.phase !== "fight") castCharge += dt * 0.8;
    if (game.phase === "casting" || game.phase === "waiting") {
      game.phase = "waiting";
      if ((game.biteTimer -= dt) <= 0) {
        game.phase = "bite";
        game.message = "BITE! SPACE to strike NOW!";
        playTone(980, 0.12, "square");
        setTimeout(() => { if (game.phase === "bite") {
          game.phase = "ready"; game.message = "It stole the bait. Cast again."; } }, 900);
      }
    }
    const wasPhase = game.phase;
    reelBurst(holding, dt);
    if (game.phase === "landed" && wasPhase === "fight") ringHarborBell();
    if (game.phase === "fight" && Math.random() < dt * 2) {
      game.dayMinute = Math.min(23 * 60 + 59, game.dayMinute + 1);
    }
  }
  renderFrame(t, shotState ? 0.016 : dt, shotState === "night" || game.dayMinute > 20 * 60);
  requestAnimationFrame(dayLoop);
}
requestAnimationFrame(dayLoop);

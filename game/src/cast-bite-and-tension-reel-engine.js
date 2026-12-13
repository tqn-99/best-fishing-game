// MOONTOW engine: cast, wait for the bite, read the tension, reel in
// bursts. A hooked fish TOWS the boat toward the rocks — the named
// mechanic. Reeling while it runs snaps the line; letting it run
// drags you. The sweet band of the tension meter is the whole game.
function seededRandom(seed) {
  let s = seed >>> 0;
  return function nextRandom() {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
const rng = seededRandom(20261213);

const game = {
  phase: "ready",            // ready | casting | waiting | bite | fight | landed | snapped
  spot: 5, bait: 3, gear: 2,
  coins: 186, caught: 7, dayMinute: 17 * 60 + 42,
  log: [0, 1, 2, 3, 4, 6, 8],          // species indexes landed today
  bucket: [8, 6, 4],                    // last three fish in the bucket
  fish: FISH_SPECIES[11], fishKg: 42.0,
  fishX: 880, fishY: 470, fishDir: 1, fishRun: 0.72,
  boatX: 300, towMeters: 38, rocksMeters: 60,
  tension: 0.78, reelProgress: 0.57, lineMeters: 24,
  castPower: 0.0, bobberX: 0, bobberY: 0, biteTimer: 0,
  message: "THE MOONTOW IS TOWING YOUR BOAT — reel in the green band!",
  splash: [], bell: 0,
};

function pickFishForSpot(spotIndex, baitIndex) {
  const pool = FISH_SPECIES.filter((f) => f.spot <= spotIndex);
  const lure = BAITS[baitIndex].lure;
  let roll = rng() - lure * 0.35;
  for (let i = pool.length - 1; i >= 0; i--) {
    if (roll > 0.82 - i * 0.055) return pool[i];
  }
  return pool[0];
}
function castLine(power) {
  game.phase = "casting";
  game.castPower = power;
  game.bobberX = game.boatX + 180 + power * 420;
  game.bobberY = 452;
  game.biteTimer = 1.2 + rng() * 2.4;
  game.message = "Cast away — watch the bobber, strike on the dip!";
}
function strikeOnBite() {
  game.fish = pickFishForSpot(game.spot, game.bait);
  game.fishKg = +(game.fish.kg * (0.8 + rng() * 0.5)).toFixed(1);
  game.phase = "fight";
  game.tension = 0.45; game.reelProgress = 0.12;
  game.fishX = game.bobberX; game.fishY = 500;
  game.towMeters = 0;
  game.message = "HOOKED: " + game.fish.name + " — it tows the boat!";
}
function reelBurst(held, dt) {
  if (game.phase !== "fight") return;
  const gear = GEAR_UPGRADES[game.gear].reel;
  const running = Math.sin(performance.now() / 900) > 0.15;
  game.fishRun += ((running ? 1 : 0.25) - game.fishRun) * dt * 2;
  if (held) {
    game.tension += dt * (0.34 + game.fish.fight * 0.5) * (running ? 1.7 : 0.55);
    game.reelProgress += dt * 0.055 * gear * (game.tension < 0.92 ? 1 : 0.2);
  } else {
    game.tension -= dt * 0.5;
    game.reelProgress -= dt * 0.012 * game.fish.fight;
  }
  game.tension = Math.max(0, Math.min(1.05, game.tension));
  game.reelProgress = Math.max(0, Math.min(1, game.reelProgress));
  // The tow: a running fish drags the boat toward the rocks.
  game.towMeters += dt * game.fishRun * game.fish.fight * 3.2;
  game.boatX = 300 + game.towMeters * 2.4;
  game.lineMeters = Math.max(4, 42 - game.reelProgress * 38);
  game.fishX += game.fishDir * dt * (40 + game.fishRun * 130);
  if (game.fishX > 1010) game.fishDir = -1;
  if (game.fishX < game.boatX + 260) game.fishDir = 1;
  game.fishY = 470 + Math.sin(performance.now() / 260) * 46 * game.fishRun;
  if (game.tension >= 1) snapLine();
  else if (game.towMeters >= game.rocksMeters) snapLine("towed onto the rocks");
  else if (game.reelProgress >= 1) landFish();
}
function landFish() {
  game.phase = "landed";
  game.caught += 1;
  game.coins += game.fish.coins;
  if (!game.log.includes(FISH_SPECIES.indexOf(game.fish))) {
    game.log.push(FISH_SPECIES.indexOf(game.fish));
  }
  game.bucket = [FISH_SPECIES.indexOf(game.fish), ...game.bucket].slice(0, 3);
  game.bell = 1;
  game.message = "LANDED " + game.fish.name + " " + game.fishKg + " kg — +" +
    game.fish.coins + " coins! The bell rings.";
  spawnSplash(game.boatX + 150, 452, 26);
}
function snapLine(why) {
  game.phase = "snapped";
  game.message = "LINE SNAPPED" + (why ? " — " + why : " — you reeled through its run") +
    ". Ease off when it runs.";
  spawnSplash(game.fishX, 452, 18);
}
function spawnSplash(x, y, count) {
  for (let i = 0; i < count; i++) {
    game.splash.push({ x, y, vx: (rng() - 0.5) * 220, vy: -60 - rng() * 190, life: 0.9 });
  }
}
function sellBucketAtShop() {
  const worth = game.bucket.reduce((sum, i) => sum + FISH_SPECIES[i].coins, 0);
  game.message = "Shop pays " + worth + " coins for the bucket. Day total " +
    game.coins + " / target " + DAY_TARGET_COINS + ".";
  return worth;
}

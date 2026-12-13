// MOONTOW render: dawn harbor, animated water, the boat under tow,
// a leaping fish on a bent line, tension meter, HUD chips and the
// catch log with prices — every brief element readable at 300px.
const canvas = document.getElementById("sea");
const ctx = canvas.getContext("2d");
const W = 1280, H = 720, WATER_Y = 452;

function drawSkyAndHarbor(t, night) {
  const sky = ctx.createLinearGradient(0, 0, 0, WATER_Y);
  if (night) { sky.addColorStop(0, "#101c3f"); sky.addColorStop(1, "#3a4a7a"); }
  else { sky.addColorStop(0, "#2b5a8a"); sky.addColorStop(0.6, "#e8906a"); sky.addColorStop(1, "#f7c873"); }
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, WATER_Y);
  // sun or moon
  ctx.fillStyle = night ? "#f4f1de" : "#fff3b0";
  ctx.beginPath(); ctx.arc(night ? 1060 : 150, night ? 92 : 120, night ? 34 : 44, 0, 7); ctx.fill();
  if (night) { ctx.fillStyle = "#101c3f"; ctx.beginPath(); ctx.arc(1082, 82, 30, 0, 7); ctx.fill(); }
  // clouds drifting
  ctx.fillStyle = night ? "rgba(200,210,240,.25)" : "rgba(255,240,220,.75)";
  for (let i = 0; i < 6; i++) {
    const cx = ((i * 240 + t * 12) % 1400) - 60, cy = 56 + (i % 3) * 44;
    ctx.beginPath(); ctx.ellipse(cx, cy, 74, 20, 0, 0, 7); ctx.ellipse(cx + 44, cy + 8, 52, 16, 0, 0, 7); ctx.fill();
  }
  // far mountains + lighthouse
  ctx.fillStyle = night ? "#1d2c52" : "#5a6f96";
  ctx.beginPath(); ctx.moveTo(0, WATER_Y);
  [180, 330, 470, 640, 820, 1010, 1280].forEach((x, i) => ctx.lineTo(x, WATER_Y - 60 - (i % 3) * 52));
  ctx.lineTo(W, WATER_Y); ctx.fill();
  ctx.fillStyle = "#e8e2d4"; ctx.fillRect(1176, 300, 26, 152);
  ctx.fillStyle = "#c0392b"; ctx.fillRect(1176, 330, 26, 22); ctx.fillRect(1176, 378, 26, 22);
  ctx.fillStyle = "#ffe9a3"; ctx.beginPath(); ctx.arc(1189, 292, 13, 0, 7); ctx.fill();
  ctx.fillStyle = "rgba(255,233,163,.20)";
  ctx.beginPath(); ctx.moveTo(1189, 292); ctx.lineTo(900, 430); ctx.lineTo(900, 470); ctx.fill();
  // harbor houses + bell buoy
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = ["#8a5a44", "#a06a4a", "#7a4f3d", "#96604a", "#84543f"][i];
    ctx.fillRect(24 + i * 54, 392, 46, 60);
    ctx.fillStyle = "#4a3226";
    ctx.beginPath(); ctx.moveTo(18 + i * 54, 392); ctx.lineTo(47 + i * 54, 366); ctx.lineTo(76 + i * 54, 392); ctx.fill();
    ctx.fillStyle = "#ffd97a"; ctx.fillRect(38 + i * 54, 414, 12, 14);
  }
}
function drawWaterAndRocks(t, night) {
  const sea = ctx.createLinearGradient(0, WATER_Y, 0, H);
  sea.addColorStop(0, night ? "#173a5e" : "#1f6f9e");
  sea.addColorStop(1, night ? "#081a30" : "#0d3d5c");
  ctx.fillStyle = sea; ctx.fillRect(0, WATER_Y, W, H - WATER_Y);
  ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 2;
  for (let r = 0; r < 7; r++) {
    ctx.beginPath();
    for (let x = 0; x <= W; x += 16) {
      const y = WATER_Y + 18 + r * 34 + Math.sin(x / 60 + t * 2 + r) * 4;
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // rocks the fish tows you toward
  ctx.fillStyle = "#3d4654";
  [[1090, 470, 90], [1160, 486, 70], [1030, 492, 56]].forEach(([x, y, s]) => {
    ctx.beginPath(); ctx.moveTo(x - s / 2, y + 40); ctx.lineTo(x, y - s / 2); ctx.lineTo(x + s / 2, y + 40); ctx.fill();
  });
  // underwater silhouettes
  ctx.fillStyle = "rgba(10,40,70,.55)";
  for (let i = 0; i < 8; i++) {
    const x = ((i * 173 + t * (14 + i * 3)) % 1300) - 20;
    drawFishShape(x, 560 + (i % 3) * 46, 34, 1, "rgba(10,40,70,.55)", t + i);
  }
  // warning pill below the catch-log panel (which ends at y=532),
  // drawn last so neither the log nor the silhouettes cover it
  const rocksLabel = "⚠ ROCKS " + Math.max(0, Math.round(game.rocksMeters - game.towMeters)) + " m";
  ctx.font = "bold 17px system-ui";
  ctx.fillStyle = "rgba(8,30,48,.88)";
  ctx.beginPath();
  ctx.roundRect(1010, 542, ctx.measureText(rocksLabel).width + 24, 32, 9); ctx.fill();
  ctx.fillStyle = "#ffb3ab"; ctx.fillText(rocksLabel, 1022, 564);
}
function drawFishShape(x, y, size, dir, color, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1);
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.ellipse(0, 0, size, size * 0.42, Math.sin(t * 6) * 0.12, 0, 7); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-size * 0.9, 0); ctx.lineTo(-size * 1.55, -size * 0.55);
  ctx.lineTo(-size * 1.55, size * 0.55); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-size * 0.1, -size * 0.38); ctx.lineTo(size * 0.35, -size * 0.95);
  ctx.lineTo(size * 0.55, -size * 0.3); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(size * 0.62, -size * 0.12, size * 0.11, 0, 7); ctx.fill();
  ctx.fillStyle = "#10222e"; ctx.beginPath(); ctx.arc(size * 0.66, -size * 0.12, size * 0.055, 0, 7); ctx.fill();
  ctx.restore();
}
function drawBoatAnglerAndLine(t) {
  const bx = game.boatX, by = WATER_Y - 6 + Math.sin(t * 2.2) * 4;
  ctx.fillStyle = "rgba(255,255,255,.5)";
  ctx.beginPath(); ctx.ellipse(bx + 60, WATER_Y + 16, 130, 12, 0, 0, 7); ctx.fill();
  // hull under tow, bow dipping toward the fish
  ctx.save(); ctx.translate(bx, by); ctx.rotate(0.05 + game.fishRun * 0.05);
  ctx.fillStyle = "#7a4a2b";
  ctx.beginPath(); ctx.moveTo(-110, -34); ctx.lineTo(150, -34); ctx.lineTo(104, 26); ctx.lineTo(-66, 26); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#96603a"; ctx.fillRect(-110, -46, 260, 14);
  ctx.fillStyle = "#f4e3c2"; ctx.font = "bold 19px system-ui"; ctx.fillText("MOONTOW", -52, 4);
  // bucket with counted catch
  ctx.fillStyle = "#b8433a"; ctx.fillRect(-96, -84, 44, 40);
  game.bucket.forEach((fi, i) => drawFishShape(-84 + i * 14, -92 - i * 4, 17, 1, FISH_SPECIES[fi].color, t + i));
  ctx.fillStyle = "#fff"; ctx.font = "bold 15px system-ui";
  ctx.fillText("×" + game.caught, -88, -52);
  // angler leaning back against the tow
  ctx.strokeStyle = "#c94f3d"; ctx.lineWidth = 20; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(28, -46); ctx.lineTo(6, -118); ctx.stroke();
  ctx.fillStyle = "#f2c79b"; ctx.beginPath(); ctx.arc(2, -134, 17, 0, 7); ctx.fill();
  ctx.fillStyle = "#e8b93e"; ctx.beginPath(); ctx.ellipse(2, -146, 30, 9, -0.15, 0, 7); ctx.fill();
  ctx.strokeStyle = "#2e6f8e"; ctx.lineWidth = 13;
  ctx.beginPath(); ctx.moveTo(10, -104); ctx.lineTo(66, -128); ctx.stroke();
  // bent rod
  const bend = game.phase === "fight" ? 46 + game.tension * 60 : 12;
  ctx.strokeStyle = "#4a3226"; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(58, -122);
  ctx.quadraticCurveTo(150, -196, 218, -178 + bend * 0.4); ctx.stroke();
  ctx.restore();
  const tipX = bx + 218, tipY = by - 178 + bend * 0.4;
  // the line to the fish (or bobber)
  const endX = game.phase === "fight" || game.phase === "landed" ? game.fishX : game.bobberX || bx + 420;
  const endY = game.phase === "fight" || game.phase === "landed" ? game.fishY : WATER_Y + 4;
  ctx.strokeStyle = game.tension > 0.9 ? "#ff5a4e" : "#ffffff";
  ctx.lineWidth = game.tension > 0.9 ? 3.4 : 2.2;
  ctx.beginPath(); ctx.moveTo(tipX, tipY);
  ctx.quadraticCurveTo((tipX + endX) / 2, Math.min(tipY, endY) - 30 + game.tension * 44, endX, endY);
  ctx.stroke();
  if (game.phase !== "fight" && game.phase !== "landed") {
    ctx.fillStyle = "#e23b3b"; ctx.beginPath(); ctx.arc(endX, endY, 10, 0, 7); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(endX, endY - 5, 6, 0, 7); ctx.fill();
  }
  return { tipX, tipY };
}
function drawHookedFishAndSplash(t, dt) {
  if (game.phase === "fight" || game.phase === "landed") {
    const leap = Math.max(0, Math.sin(t * 2.6)) * 60 * game.fishRun;
    drawFishShape(game.fishX, game.fishY - leap, 30 + game.fish.kg * 1.5,
      game.fishDir, game.fish.color, t);
    // label on a dark pill, clamped clear of the catch-log panel
    // (x >= 1010) so long names are never clipped by it
    const fishLabel = game.fish.name + " · " + game.fishKg + " kg · " + game.fish.coins + "c";
    ctx.font = "bold 21px system-ui";
    const labelW = ctx.measureText(fishLabel).width + 28;
    const labelX = Math.max(labelW / 2 + 8, Math.min(game.fishX, 1002 - labelW / 2));
    const labelY = game.fishY - leap - 64;
    ctx.fillStyle = "rgba(8,30,48,.85)";
    ctx.beginPath(); ctx.roundRect(labelX - labelW / 2, labelY - 26, labelW, 36, 10); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.textAlign = "center";
    ctx.fillText(fishLabel, labelX, labelY);
    ctx.textAlign = "left";
    if (Math.random() < 0.5) spawnSplash(game.fishX, WATER_Y + 6, 2);
  }
  game.splash = game.splash.filter((p) => (p.life -= dt) > 0);
  ctx.fillStyle = "rgba(255,255,255,.9)";
  game.splash.forEach((p) => {
    p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 520 * dt;
    ctx.beginPath(); ctx.arc(p.x, p.y, 3.4, 0, 7); ctx.fill();
  });
}
function drawHudChipsAndTension() {
  const hh = String(Math.floor(game.dayMinute / 60)).padStart(2, "0");
  const mm = String(game.dayMinute % 60).padStart(2, "0");
  const chips = [
    "🕐 " + hh + ":" + mm, "🪙 " + game.coins + " / " + DAY_TARGET_COINS,
    "🐟 caught ×" + game.caught, "🎣 " + GEAR_UPGRADES[game.gear].name,
    "🪱 " + BAITS[game.bait].name, "📍 " + FISHING_SPOTS[game.spot].name,
  ];
  ctx.font = "bold 18px system-ui";
  let x = 16;
  chips.forEach((chip) => {
    const w = ctx.measureText(chip).width + 26;
    ctx.fillStyle = "rgba(8,30,48,.82)";
    ctx.beginPath(); ctx.roundRect(x, 14, w, 38, 10); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.fillText(chip, x + 13, 40);
    x += w + 10;
  });
  // headline mechanic
  ctx.fillStyle = "rgba(8,30,48,.85)";
  ctx.beginPath(); ctx.roundRect(16, 62, 560, 52, 12); ctx.fill();
  ctx.fillStyle = "#ffe9a3"; ctx.font = "bold 27px system-ui";
  ctx.fillText("MOONTOW — the fish tow your boat!", 32, 98);
  // tension meter with green sweet band
  const tx = 330, ty = 640, tw = 560;
  ctx.fillStyle = "rgba(8,30,48,.88)";
  ctx.beginPath(); ctx.roundRect(tx - 16, ty - 40, tw + 32, 94, 12); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.font = "bold 17px system-ui";
  ctx.fillText("LINE TENSION — reel in the green, ease off on its run", tx, ty - 14);
  ctx.fillStyle = "#274b63"; ctx.fillRect(tx, ty, tw, 20);
  ctx.fillStyle = "#37c978"; ctx.fillRect(tx + tw * 0.45, ty, tw * 0.37, 20);
  ctx.fillStyle = "#e8b93e"; ctx.fillRect(tx + tw * 0.82, ty, tw * 0.1, 20);
  ctx.fillStyle = "#ff5a4e"; ctx.fillRect(tx + tw * 0.92, ty, tw * 0.08, 20);
  ctx.fillStyle = "#fff";
  ctx.fillRect(tx + tw * Math.min(1, game.tension) - 3, ty - 6, 6, 32);
  ctx.font = "bold 16px system-ui";
  ctx.fillText("reel " + Math.round(game.reelProgress * 100) + "% · line " +
    Math.round(game.lineMeters) + " m · towed " + Math.round(game.towMeters) + " m",
    tx, ty + 42);
}
function drawCatchLogAndShop() {
  const lx = 1010, ly = 62, lw = 254;
  ctx.fillStyle = "rgba(8,30,48,.90)";
  ctx.beginPath(); ctx.roundRect(lx, ly, lw, 470, 14); ctx.fill();
  ctx.fillStyle = "#ffe9a3"; ctx.font = "bold 21px system-ui";
  ctx.fillText("📖 CATCH LOG " + game.log.length + "/12", lx + 16, ly + 32);
  ctx.font = "15px system-ui";
  FISH_SPECIES.forEach((fish, i) => {
    const y = ly + 62 + i * 27, got = game.log.includes(i);
    drawFishShape(lx + 30, y - 5, 13, 1, got ? fish.color : "rgba(160,180,200,.35)", i);
    ctx.fillStyle = got ? "#fff" : "rgba(200,215,230,.55)";
    ctx.fillText((got ? "✓ " : "? ") + fish.name, lx + 56, y);
    ctx.fillStyle = "#ffd97a"; ctx.textAlign = "right";
    ctx.fillText(fish.coins + "c", lx + lw - 14, y); ctx.textAlign = "left";
  });
  const worth = game.bucket.reduce((s, i) => s + FISH_SPECIES[i].coins, 0);
  ctx.fillStyle = "#37c978"; ctx.font = "bold 18px system-ui";
  ctx.fillText("🛒 SHOP: bucket = " + worth + "c", lx + 16, ly + 62 + 12 * 27 + 12);
  ctx.fillStyle = "#fff"; ctx.font = "15px system-ui";
  ctx.fillText("day " + game.coins + "c / target " + DAY_TARGET_COINS + "c", lx + 16, ly + 62 + 12 * 27 + 38);
}
function drawMessageBar() {
  ctx.fillStyle = "rgba(8,30,48,.88)";
  ctx.beginPath(); ctx.roundRect(16, 548, 660, 44, 12); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.font = "bold 19px system-ui";
  ctx.fillText(game.message, 32, 577);
  ctx.font = "15px system-ui"; ctx.fillStyle = "rgba(255,255,255,.85)";
  ctx.fillText("SPACE hold/release cast · SPACE strike · hold SPACE reel · 1-6 spot · B bait · S sell · G gear",
    18, 712);
}
function renderFrame(t, dt, night) {
  drawSkyAndHarbor(t, night);
  drawWaterAndRocks(t, night);
  drawBoatAnglerAndLine(t);
  drawHookedFishAndSplash(t, dt);
  drawHudChipsAndTension();
  drawCatchLogAndShop();
  drawMessageBar();
}

(() => {
  "use strict";

  const byId = (id) => document.getElementById(id);
  const canvas = byId("game");
  const context = canvas.getContext("2d");
  const elements = Object.fromEntries([
    "shell", "arena", "cover", "start", "stage", "beacons", "timer", "points-label", "points",
    "mission", "hull", "charge", "pause", "sound", "fullscreen", "announcement", "touch-dash",
    "dash", "overlay", "overlay-tag", "overlay-title", "overlay-copy", "report",
    "report-score", "report-best", "report-beacons", "action", "restart",
  ].map((id) => [id, byId(id)]));
  const hullPips = Array.from(elements.hull.querySelectorAll(".pips i"));
  const missionText = elements.mission.querySelector("span");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const TAU = Math.PI * 2;
  const DASH_TIME = 0.23;
  const DASH_COOLDOWN = 2.45;
  const CHAIN_TIME = 4;
  const controls = {
    KeyW: [0, -1], ArrowUp: [0, -1],
    KeyA: [-1, 0], ArrowLeft: [-1, 0],
    KeyS: [0, 1], ArrowDown: [0, 1],
    KeyD: [1, 0], ArrowRight: [1, 0],
  };
  const routes = [
    {
      name: "稀薄外环", time: 40, rocks: 5, gate: [0.84, 0.52],
      beacons: [[0.26, 0.52], [0.40, 0.22], [0.61, 0.33], [0.48, 0.74], [0.76, 0.73]],
      briefing: "靠近信标即可回收",
    },
    {
      name: "离子潮汐", time: 47, rocks: 8, gate: [0.82, 0.22],
      beacons: [[0.25, 0.27], [0.23, 0.74], [0.42, 0.53], [0.50, 0.20], [0.61, 0.78], [0.72, 0.44], [0.83, 0.68]],
      pulse: 8.5, sources: [[0.64, 0.5], [0.29, 0.56]], briefing: "用冲刺穿过扩散的离子波",
    },
    {
      name: "日冕裂隙", time: 54, rocks: 11, gate: [0.84, 0.51],
      beacons: [[0.19, 0.23], [0.21, 0.78], [0.36, 0.40], [0.39, 0.64], [0.51, 0.16], [0.56, 0.86], [0.62, 0.53], [0.74, 0.25], [0.82, 0.75]],
      pulse: 6.5, sources: [[0.63, 0.43], [0.34, 0.64], [0.71, 0.68]], briefing: "离子波更密集，注意冲刺充能",
    },
  ];

  const keys = new Set();
  const world = { width: 1, height: 1, unit: 1, ratio: 1 };
  let pointer = null;
  let run = null;
  let mode = "ready";
  let lastFrame = 0;
  let ambient = 0;
  let audio = null;
  let sound = readSave("sound") === "on";
  let best = Number(readSave("best")) || 0;

  function readSave(key) {
    try {
      return localStorage.getItem("ember-run:" + key);
    } catch {
      return null;
    }
  }

  function save(key, value) {
    try {
      localStorage.setItem("ember-run:" + key, value);
    } catch {
      // The game also runs when browser storage is disabled.
    }
  }

  function randomSeries(seed) {
    return () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  const starRandom = randomSeries(7639);
  const stars = Array.from({ length: 160 }, () => ({
    x: starRandom(), y: starRandom(), size: 0.35 + starRandom() ** 3 * 1.3,
    phase: starRandom() * TAU, tint: starRandom() > 0.83 ? "#ffc0a6" : "#d7c4e5",
  }));

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function position(element, point) {
    [element.x, element.y] = [point[0] * world.width, point[1] * world.height];
    return element;
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const scaleX = rect.width / world.width;
    const scaleY = rect.height / world.height;
    world.width = rect.width;
    world.height = rect.height;
    world.unit = clamp(Math.min(rect.width, rect.height) / 545, 0.73, 1.4);
    world.ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * world.ratio);
    canvas.height = Math.round(rect.height * world.ratio);
    if (run) {
      run.ship.x *= scaleX;
      run.ship.y *= scaleY;
      run.effects = [];
    }
    pointer = null;
  }

  function setSound() {
    const label = sound ? "静音" : "开启音效";
    elements.sound.setAttribute("aria-label", label);
    elements.sound.setAttribute("aria-pressed", String(sound));
    elements.sound.title = label;
    elements.sound.querySelector("use").setAttribute("href", sound ? "#icon-sound" : "#icon-muted");
  }

  function enableAudio() {
    if (!sound) return;
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (Audio && !audio) audio = new Audio();
      if (audio?.state === "suspended") audio.resume().catch(() => {});
    } catch {
      // Audio is optional.
    }
  }

  function tone(frequency, destination, duration, volume, offset = 0, shape = "sine") {
    if (!sound || audio?.state !== "running") return;
    const time = audio.currentTime + offset;
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = shape;
    oscillator.frequency.setValueAtTime(frequency, time);
    oscillator.frequency.exponentialRampToValueAtTime(destination, time + duration);
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.exponentialRampToValueAtTime(volume, time + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.start(time);
    oscillator.stop(time + duration);
  }

  function chime(frequencies) {
    frequencies.forEach((frequency, i) => tone(frequency, frequency * 0.998, 0.22, 0.075, i * 0.075));
  }

  function makeRocks(stageIndex, amount) {
    const random = randomSeries(8071 + stageIndex * 933);
    return Array.from({ length: amount }, (_, i) => {
      const vertices = Array.from({ length: 9 }, () => 0.76 + random() * 0.26);
      return {
        baseX: 0.22 + (i % 4) * 0.185 + random() * 0.085,
        baseY: 0.23 + (Math.floor(i / 4) % 3) * 0.27 + random() * 0.08,
        phase: random() * TAU, offset: random() * TAU,
        size: 19 + random() * 13 + stageIndex * 1.5, vertices,
        rangeX: 0.075 + random() * 0.095, rangeY: 0.06 + random() * 0.11,
        rate: 0.30 + stageIndex * 0.10 + random() * 0.12,
      };
    });
  }

  function prepareStage(stageIndex) {
    const route = routes[stageIndex];
    Object.assign(run, {
      stageIndex, route, left: route.time, elapsed: 0, nextPulse: 3.2, pulseCount: 0,
      pulses: [], effects: [], chain: 0, chainLeft: 0, gateOpen: false, exhaust: 0, shake: 0,
      beacons: route.beacons.map((point, i) => ({ point, phase: i * 1.7, collected: false })),
      rocks: makeRocks(stageIndex, route.rocks),
      ship: position({ vx: 0, vy: 0, angle: 0, invulnerable: 0, dash: 0, cooldown: 0 }, [0.14, 0.52]),
    });
    announce(route.name + " · " + route.briefing, 3.6);
  }

  function begin() {
    enableAudio();
    run = { score: 0, totalBeacons: 0, hull: 3 };
    prepareStage(0);
    setMode("playing");
    chime([220, 330, 440]);
  }

  function setMode(next) {
    mode = next;
    elements.arena.dataset.state = next;
    elements.cover.hidden = next !== "ready";
    elements["touch-dash"].hidden = next !== "playing";
    elements.pause.hidden = !["playing", "paused"].includes(next);
    elements.overlay.hidden = ["ready", "playing"].includes(next);
    if (next !== "playing") elements.announcement.hidden = true;
    const paused = next === "paused";
    const pauseLabel = paused ? "继续" : "暂停";
    elements.pause.title = pauseLabel + " (P)";
    elements.pause.setAttribute("aria-label", pauseLabel);
    elements.pause.querySelector("use").setAttribute("href", paused ? "#icon-play" : "#icon-pause");
    keys.clear();
    pointer = null;
    updateHud();
    if (next === "playing") canvas.focus({ preventScroll: true });
    else if (!elements.overlay.hidden) elements.action.focus({ preventScroll: true });
  }

  function showOverlay(tag, title, copy, action, report = false) {
    elements["overlay-tag"].textContent = tag;
    elements["overlay-title"].textContent = title;
    elements["overlay-copy"].textContent = copy;
    elements.action.textContent = action;
    elements.report.hidden = !report;
    elements.restart.hidden = mode !== "paused";
  }

  function togglePause() {
    if (mode === "playing") {
      setMode("paused");
      showOverlay("飞行暂停", "停在轨道上", "计时已暂停。准备好就继续飞行。", "继续飞行");
    } else if (mode === "paused") {
      enableAudio();
      setMode("playing");
    }
  }

  function useAction() {
    if (mode === "paused") {
      togglePause();
    } else if (mode === "between") {
      run.hull = Math.min(3, run.hull + 1);
      prepareStage(run.stageIndex + 1);
      setMode("playing");
      chime([262, 392, 523]);
    } else if (mode === "victory" || mode === "over" || mode === "ready") {
      begin();
    }
  }

  function finish(success, title, copy) {
    const brokeRecord = run.score > best;
    if (brokeRecord) {
      best = run.score;
      save("best", String(best));
    }
    elements["report-score"].textContent = run.score.toLocaleString("zh-CN");
    elements["report-best"].textContent = best.toLocaleString("zh-CN");
    elements["report-beacons"].textContent = run.totalBeacons + " / 21";
    setMode(success ? "victory" : "over");
    showOverlay(brokeRecord ? "刷新本机最高分" : "飞行报告", title, copy, success ? "再飞一局" : "重新开始", true);
    if (success) chime([392, 523, 659, 784]);
    else tone(145, 58, 0.45, 0.10, 0, "triangle");
  }

  function dock() {
    const bonus = Math.ceil(run.left) * 12 + run.hull * 100;
    run.score += bonus;
    if (run.stageIndex === routes.length - 1) {
      finish(true, "全线撤离成功", "21 枚信标已回收，日蚀带的通信重新上线。");
      return;
    }
    setMode("between");
    showOverlay("已离开 · " + run.route.name, "航段完成", "撤离加分 " + bonus + "。进入下一段时，恢复一格护盾。", "进入" + routes[run.stageIndex + 1].name);
    chime([330, 440, 660]);
  }

  function announce(message, seconds, good = false) {
    run.noticeUntil = run.elapsed + seconds;
    elements.announcement.textContent = message;
    elements.announcement.classList.toggle("open", good);
    elements.announcement.hidden = false;
  }

  function timeLabel(seconds) {
    const time = Math.ceil(Math.max(seconds, 0));
    return Math.floor(time / 60) + ":" + String(time % 60).padStart(2, "0");
  }

  function renderValue(element, html) {
    if (html !== element.dataset.value) {
      element.dataset.value = html;
      element.innerHTML = html;
    }
  }

  function updateHud() {
    const route = run?.route || routes[0];
    const stageIndex = run?.stageIndex ?? 0;
    const remaining = run?.left ?? route.time;
    const hull = run?.hull ?? 3;
    const charge = 1 - (run?.ship.cooldown ?? 0) / DASH_COOLDOWN;
    renderValue(elements.stage, "0" + (stageIndex + 1) + "<span> / 03</span>");
    renderValue(elements.beacons, (route.beacons.length - (run?.beacons.filter((item) => !item.collected).length ?? route.beacons.length)) + "<span> / " + route.beacons.length + "</span>");
    renderValue(elements.timer, timeLabel(remaining));
    elements.timer.classList.toggle("urgent", remaining <= 10);
    const pointsLabel = mode === "ready" ? "本机最高分" : "本局得分";
    if (elements["points-label"].textContent !== pointsLabel) elements["points-label"].textContent = pointsLabel;
    renderValue(elements.points, (run?.score ?? best).toLocaleString("zh-CN"));
    const mission = run?.gateOpen ? "撤离环已开启" : "回收信标，进入撤离环";
    if (missionText.textContent !== mission) missionText.textContent = mission;
    elements.mission.classList.toggle("open", Boolean(run?.gateOpen));
    hullPips.forEach((pip, i) => pip.classList.toggle("lost", i >= hull));
    elements.hull.setAttribute("aria-label", "护盾 " + hull + " / 3");
    elements.charge.value = charge;
    elements.dash.classList.toggle("cooling", charge < 1);
  }

  function movement() {
    let x = 0;
    let y = 0;
    for (const key of keys) {
      x += controls[key][0];
      y += controls[key][1];
    }
    if (pointer) {
      x += clamp((pointer.x - pointer.startX) / 30, -1, 1);
      y += clamp((pointer.y - pointer.startY) / 30, -1, 1);
    }
    const length = Math.hypot(x, y);
    return length > 1 ? [x / length, y / length] : [x, y];
  }

  function dash() {
    if (mode !== "playing" || run.ship.cooldown > 0) return;
    const ship = run.ship;
    const [x, y] = movement();
    if (Math.hypot(x, y) > 0.15) ship.angle = Math.atan2(y, x);
    ship.dash = DASH_TIME;
    ship.cooldown = DASH_COOLDOWN;
    burst(ship.x, ship.y, "#9af5e4", 13, 105, 0.40);
    tone(330, 78, 0.19, 0.09, 0, "triangle");
  }

  function burst(x, y, tint, count, speed, lifetime) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * TAU;
      const velocity = (0.25 + Math.random() * 0.75) * speed * world.unit;
      const life = lifetime * (0.45 + Math.random() * 0.55);
      run.effects.push({ x, y, vx: Math.cos(angle) * velocity, vy: Math.sin(angle) * velocity, tint, life, max: life, size: 1 + Math.random() * 2 });
    }
  }

  function updateShip(dt) {
    const ship = run.ship;
    const [x, y] = movement();
    const moving = Math.hypot(x, y) > 0.09;
    const velocity = (ship.dash > 0 ? 690 : 242) * world.unit;
    if (ship.dash > 0) {
      ship.vx = Math.cos(ship.angle) * velocity;
      ship.vy = Math.sin(ship.angle) * velocity;
    } else {
      if (moving) {
        const angle = Math.atan2(y, x);
        const delta = Math.atan2(Math.sin(angle - ship.angle), Math.cos(angle - ship.angle));
        ship.angle += delta * (1 - Math.exp(-20 * dt));
      }
      const response = 1 - Math.exp(-(moving ? 13 : 10) * dt);
      ship.vx += (x * velocity - ship.vx) * response;
      ship.vy += (y * velocity - ship.vy) * response;
    }
    const margin = 16 * world.unit;
    ship.x = clamp(ship.x + ship.vx * dt, margin, world.width - margin);
    ship.y = clamp(ship.y + ship.vy * dt, margin, world.height - margin);
    if (moving || ship.dash > 0) {
      run.exhaust -= dt;
      if (run.exhaust <= 0) {
        run.exhaust = ship.dash > 0 ? 0.012 : 0.035;
        burst(ship.x - Math.cos(ship.angle) * margin, ship.y - Math.sin(ship.angle) * margin,
          ship.dash > 0 ? "#9af5e4" : "#ff886f", ship.dash > 0 ? 3 : 1, 29, 0.28);
      }
    }
    ship.cooldown = Math.max(0, ship.cooldown - dt);
    ship.invulnerable = Math.max(0, ship.invulnerable - dt);
  }

  function collectBeacons() {
    const reach = 29 * world.unit;
    const ship = run.ship;
    for (const beacon of run.beacons) {
      if (beacon.collected) continue;
      position(beacon, beacon.point);
      if (Math.hypot(ship.x - beacon.x, ship.y - beacon.y) >= reach) continue;
      beacon.collected = true;
      run.totalBeacons++;
      run.chain = run.chainLeft > 0 ? Math.min(run.chain + 1, 4) : 1;
      run.chainLeft = CHAIN_TIME;
      const points = 100 * run.chain;
      run.score += points;
      burst(beacon.x, beacon.y, "#ffad8f", 18, 145, 0.62);
      run.effects.push({ x: beacon.x, y: beacon.y - 13, vx: 0, vy: -27, text: "+" + points, life: 0.8, max: 0.8, tint: "#ffe0c2" });
      tone(400 + run.chain * 125, 650 + run.chain * 130, 0.18, 0.08);
    }
    if (!run.gateOpen && run.beacons.every((beacon) => beacon.collected)) {
      run.gateOpen = true;
      announce("信标已全部回收 · 飞入青色撤离环", 4.2, true);
      chime([330, 440, 587]);
    }
  }

  function rockPosition(rock) {
    const angle = run.elapsed * rock.rate + rock.phase;
    return {
      x: (rock.baseX + Math.cos(angle) * rock.rangeX) * world.width,
      y: (rock.baseY + Math.sin(angle + rock.offset) * rock.rangeY) * world.height,
      turn: rock.offset + angle * 0.57,
    };
  }

  function hit(x, y) {
    const ship = run.ship;
    if (ship.invulnerable > 0 || ship.dash > 0) return;
    ship.invulnerable = 1.35;
    run.hull--;
    run.chainLeft = 0;
    if (!reducedMotion.matches) run.shake = 0.22;
    burst(ship.x, ship.y, "#ff725f", 28, 160, 0.66);
    const angle = Math.atan2(ship.y - y, ship.x - x);
    ship.vx = Math.cos(angle) * 230 * world.unit;
    ship.vy = Math.sin(angle) * 230 * world.unit;
    tone(160, 68, 0.25, 0.10, 0, "triangle");
    if (!run.hull) finish(false, "护盾耗尽", "碎片和离子波会损伤护盾。冲刺期间可以安全穿过它们。");
  }

  function pulseRadius(pulse) {
    return Math.max(0, pulse.age - 1.35) * 164 * world.unit;
  }

  function updateHazards(dt) {
    const ship = run.ship;
    for (const rock of run.rocks) {
      const target = rockPosition(rock);
      if (Math.hypot(ship.x - target.x, ship.y - target.y) < (rock.size * 0.8 + 7) * world.unit) {
        hit(target.x, target.y);
        if (mode !== "playing") return;
      }
    }

    if (run.route.pulse && run.elapsed >= run.nextPulse) {
      const points = run.route.sources;
      run.pulses.push({ point: points[run.pulseCount % points.length], age: 0 });
      run.nextPulse += run.route.pulse;
      run.pulseCount++;
      tone(174, 208, 0.28, 0.045);
    }
    const distance = Math.hypot(world.width, world.height);
    for (const pulse of run.pulses) {
      pulse.age += dt;
      const radius = pulseRadius(pulse);
      position(pulse, pulse.point);
      const range = Math.hypot(ship.x - pulse.x, ship.y - pulse.y);
      if (radius > 0 && Math.abs(range - radius) < 14 * world.unit) {
        hit(pulse.x, pulse.y);
        if (mode !== "playing") return;
      }
    }
    run.pulses = run.pulses.filter((pulse) => pulseRadius(pulse) < distance);
  }

  function update(dt) {
    run.left = Math.max(0, run.left - dt);
    run.elapsed += dt;
    if (run.left === 0) {
      finish(false, "轨道窗口关闭", "时间耗尽。连续回收信标可以拿到更高的连击分。");
      return;
    }
    run.chainLeft = Math.max(0, run.chainLeft - dt);
    run.shake = Math.max(0, run.shake - dt);
    if (run.elapsed > run.noticeUntil) elements.announcement.hidden = true;
    updateShip(dt);
    collectBeacons();
    updateHazards(dt);
    if (mode !== "playing") return;
    run.ship.dash = Math.max(0, run.ship.dash - dt);
    if (run.gateOpen) {
      const gate = position({}, run.route.gate);
      if (Math.hypot(run.ship.x - gate.x, run.ship.y - gate.y) < 30 * world.unit) {
        dock();
        return;
      }
    }
    for (const effect of run.effects) {
      effect.x += effect.vx * dt;
      effect.y += effect.vy * dt;
      effect.life -= dt;
    }
    run.effects = run.effects.filter((effect) => effect.life > 0);
    updateHud();
  }

  function circle(x, y, radius) {
    context.beginPath();
    context.arc(x, y, radius, 0, TAU);
  }

  function label(text, x, y, tint, size = 12) {
    context.font = "650 " + Math.max(11, size * world.unit) + "px system-ui, sans-serif";
    context.textAlign = "center";
    context.fillStyle = tint;
    context.fillText(text, x, y);
  }

  function drawSky() {
    context.save();
    for (const star of stars) {
      context.globalAlpha = (mode === "ready" ? 0.48 : 0.65) * (0.65 + 0.35 * Math.sin(star.phase + ambient * 0.55));
      context.fillStyle = star.tint;
      circle(star.x * world.width, star.y * world.height, star.size);
      context.fill();
    }
    context.restore();

    if (mode === "ready") return;
    const step = 52 * world.unit;
    const left = (world.width % step) / 2;
    const top = (world.height % step) / 2;
    context.beginPath();
    context.lineWidth = 1;
    context.strokeStyle = "#b68bb017";
    for (let x = left; x <= world.width; x += step) {
      context.moveTo(x, 0);
      context.lineTo(x, world.height);
    }
    for (let y = top; y <= world.height; y += step) {
      context.moveTo(0, y);
      context.lineTo(world.width, y);
    }
    context.stroke();
  }

  function drawBeacon(x, y, phase, active) {
    const t = reducedMotion.matches ? 0 : (active ? run.elapsed : ambient) * 2.6 + phase;
    context.save();
    context.translate(x, y + Math.sin(t) * 3 * world.unit);
    context.scale(world.unit, world.unit);
    context.strokeStyle = "#ff9e82";
    context.lineWidth = 1.2;
    const radius = 15 + (Math.sin(t) + 1) * 3;
    context.globalAlpha = 0.48;
    circle(0, 0, radius);
    context.stroke();
    context.globalAlpha = 1;
    context.shadowColor = "#ff755f";
    context.shadowBlur = 18;
    context.rotate(Math.PI / 4);
    context.fillStyle = "#ff9b7c";
    context.fillRect(-6, -6, 12, 12);
    context.shadowBlur = 0;
    context.fillStyle = "#fff0d8";
    context.fillRect(-3, -3, 6, 6);
    context.restore();
  }

  function drawGate() {
    const { x, y } = position({}, run.route.gate);
    context.save();
    context.translate(x, y);
    context.scale(world.unit, world.unit);
    context.strokeStyle = "#9af3d6";
    context.shadowColor = "#7debce";
    context.shadowBlur = 17;
    context.lineWidth = 2.2;
    circle(0, 0, 30);
    context.stroke();
    context.shadowBlur = 0;
    context.rotate(reducedMotion.matches ? 0 : run.elapsed * 0.7);
    for (let i = 0; i < 3; i++) {
      context.beginPath();
      context.arc(0, 0, 40, i * TAU / 3, i * TAU / 3 + 1.15);
      context.stroke();
    }
    context.restore();
    label("撤离环", x, y + 58 * world.unit, "#b8f8e7");
  }

  function drawRock(rock) {
    const { x, y, turn } = rockPosition(rock);
    context.save();
    context.translate(x, y);
    context.rotate(turn);
    context.scale(rock.size * world.unit, rock.size * world.unit);
    const shading = context.createLinearGradient(-1, -1, 1, 1);
    shading.addColorStop(0, "#4b344e");
    shading.addColorStop(0.55, "#30243d");
    shading.addColorStop(1, "#191523");
    context.beginPath();
    rock.vertices.forEach((radius, i) => {
      const angle = i * TAU / rock.vertices.length;
      const px = Math.cos(angle) * radius;
      const py = Math.sin(angle) * radius;
      if (i === 0) context.moveTo(px, py);
      else context.lineTo(px, py);
    });
    context.closePath();
    context.fillStyle = shading;
    context.fill();
    context.strokeStyle = "#c27b997e";
    context.lineWidth = 0.055;
    context.stroke();
    context.strokeStyle = "#b8809a73";
    context.lineWidth = 0.042;
    context.beginPath();
    context.moveTo(-0.55, -0.43);
    context.lineTo(-0.05, -0.18);
    context.lineTo(0.16, -0.43);
    context.moveTo(-0.05, -0.18);
    context.lineTo(0.1, 0.41);
    context.lineTo(0.56, 0.5);
    context.stroke();
    context.restore();
  }

  function drawPulse(pulse) {
    const radius = pulseRadius(pulse);
    const unit = world.unit;
    context.save();
    context.shadowColor = "#f179ae";
    context.shadowBlur = 14;
    if (radius > 0) {
      circle(pulse.x, pulse.y, radius);
      context.strokeStyle = "#f379ac52";
      context.lineWidth = 21 * unit;
      context.stroke();
      context.strokeStyle = "#ffa1c7";
      context.lineWidth = 2.3 * unit;
      context.stroke();
    } else {
      const progress = pulse.age / 1.35;
      circle(pulse.x, pulse.y, (12 + 25 * progress) * unit);
      context.strokeStyle = "#ff95be";
      context.lineWidth = 2.4 * unit;
      context.setLineDash([5, 5]);
      context.stroke();
      label("离子波", pulse.x, pulse.y - 42 * unit, "#ffc1db");
    }
    context.restore();
  }

  function drawShip() {
    const ship = run.ship;
    const invulnerable = ship.invulnerable > 0;
    const dashing = ship.dash > 0;
    context.save();
    context.translate(ship.x, ship.y);
    context.scale(world.unit, world.unit);
    if (dashing || invulnerable) {
      context.strokeStyle = dashing ? "#a3fbe5" : "#ff9c92aa";
      context.lineWidth = 1.5;
      circle(0, 0, 23 + (dashing ? ship.dash * 22 : 0));
      context.stroke();
    }
    context.rotate(ship.angle);
    const engine = dashing ? "#a3fbe5" : "#ff9376";
    context.shadowColor = engine;
    context.shadowBlur = 12;
    context.beginPath();
    context.ellipse(-15, 0, dashing ? 13 : 5 + Math.min(5, Math.hypot(ship.vx, ship.vy) / 40), 2.7, 0, 0, TAU);
    context.fillStyle = engine;
    context.fill();
    context.shadowBlur = 0;
    context.beginPath();
    context.moveTo(17, 0);
    context.lineTo(-9, -12);
    context.lineTo(-5, -4);
    context.lineTo(-11, 0);
    context.lineTo(-5, 4);
    context.lineTo(-9, 12);
    context.closePath();
    context.fillStyle = "#fdf1df";
    context.strokeStyle = "#ff9c86";
    context.lineWidth = 1;
    context.fill();
    context.stroke();
    context.beginPath();
    context.moveTo(9, 0);
    context.lineTo(-2, -2.1);
    context.lineTo(-2, 2.1);
    context.closePath();
    context.fillStyle = "#7e4559";
    context.fill();
    context.restore();
  }

  function drawEffects() {
    context.save();
    for (const effect of run.effects) {
      context.globalAlpha = effect.life / effect.max;
      if (effect.text) {
        label(effect.text, effect.x, effect.y, effect.tint, 15);
      } else {
        context.fillStyle = effect.tint;
        circle(effect.x, effect.y, effect.size * world.unit);
        context.fill();
      }
    }
    context.restore();
  }

  function drawPointer() {
    if (!pointer) return;
    context.save();
    context.strokeStyle = "#fdd8d684";
    context.fillStyle = "#f7c9c327";
    context.lineWidth = 1.2;
    circle(pointer.startX, pointer.startY, 36);
    context.stroke();
    const [x, y] = movement();
    circle(pointer.startX + x * 28, pointer.startY + y * 28, 13);
    context.fill();
    context.stroke();
    context.restore();
  }

  function draw() {
    const { width, height, unit, ratio } = world;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);
    drawSky();
    if (mode === "ready") {
      if (width > 740) {
        drawBeacon(width * 0.688, height * 0.655, 0, false);
        drawBeacon(width * 0.805, height * 0.473, 1.5, false);
        drawBeacon(width * 0.887, height * 0.66, 3, false);
      }
      return;
    }
    context.save();
    if (run.shake > 0) {
      context.translate((Math.random() - 0.5) * 25 * run.shake, (Math.random() - 0.5) * 25 * run.shake);
    }
    for (const pulse of run.pulses) drawPulse(pulse);
    for (const rock of run.rocks) drawRock(rock);
    if (run.gateOpen) drawGate();
    for (const beacon of run.beacons) {
      if (!beacon.collected) {
        position(beacon, beacon.point);
        drawBeacon(beacon.x, beacon.y, beacon.phase, true);
      }
    }
    drawEffects();
    drawShip();
    context.restore();

    if (run.chainLeft > 0 && run.chain > 1) {
      const x = width - 49 * unit;
      const y = 30 * unit;
      label("连击 ×" + run.chain, x, y, "#ffb69d", 14);
      context.fillStyle = "#ff9b81a0";
      context.fillRect(x - 25 * unit, y + 6, 50 * unit * run.chainLeft / CHAIN_TIME, 2);
    }
    drawPointer();
  }

  function frame(time) {
    const dt = lastFrame ? Math.min((time - lastFrame) / 1000, 0.036) : 0;
    lastFrame = time;
    if (!reducedMotion.matches && (mode === "ready" || mode === "playing")) ambient += dt;
    if (mode === "playing") update(dt);
    draw();
    requestAnimationFrame(frame);
  }

  window.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const code = event.code;
    if (mode === "playing" && controls[code]) {
      event.preventDefault();
      keys.add(code);
    }
    const onButton = event.target.closest?.("button");
    if (code === "Space" && mode === "playing" && !onButton) {
      event.preventDefault();
      if (!event.repeat) dash();
    }
    if (["Escape", "KeyP"].includes(code) && ["playing", "paused"].includes(mode) && !event.repeat) {
      if (code === "Escape" && document.fullscreenElement) return;
      event.preventDefault();
      togglePause();
    }
    if (code === "Enter" && ["ready", "between", "paused", "over", "victory"].includes(mode) && !onButton && !event.repeat) {
      event.preventDefault();
      useAction();
    }
  });

  window.addEventListener("keyup", (event) => keys.delete(event.code));
  window.addEventListener("blur", () => {
    keys.clear();
    pointer = null;
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && mode === "playing") togglePause();
  });

  function pointerCoordinates(event) {
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  canvas.addEventListener("pointerdown", (event) => {
    if (mode !== "playing" || pointer || event.button !== 0) return;
    event.preventDefault();
    canvas.setPointerCapture(event.pointerId);
    const { x, y } = pointerCoordinates(event);
    pointer = { id: event.pointerId, x, y, startX: x, startY: y };
  });
  canvas.addEventListener("pointermove", (event) => {
    if (pointer?.id === event.pointerId) Object.assign(pointer, pointerCoordinates(event));
  });
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
    canvas.addEventListener(type, (event) => {
      if (pointer?.id === event.pointerId) pointer = null;
    });
  }

  elements.start.addEventListener("click", begin);
  elements.pause.addEventListener("click", togglePause);
  elements.action.addEventListener("click", useAction);
  elements.restart.addEventListener("click", begin);
  elements.dash.addEventListener("click", dash);
  elements.sound.addEventListener("click", () => {
    sound = !sound;
    save("sound", sound ? "on" : "off");
    enableAudio();
    setSound();
    if (sound) chime([523, 659]);
    if (mode === "playing") canvas.focus({ preventScroll: true });
  });
  if (document.fullscreenEnabled && elements.shell.requestFullscreen) {
    elements.fullscreen.hidden = false;
    elements.fullscreen.addEventListener("click", async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await elements.shell.requestFullscreen();
      } catch {
        // Fullscreen may be blocked inside an embedded browser.
      }
      if (mode === "playing") canvas.focus({ preventScroll: true });
    });
    document.addEventListener("fullscreenchange", () => {
      const title = document.fullscreenElement ? "退出全屏" : "全屏";
      elements.fullscreen.title = title;
      elements.fullscreen.setAttribute("aria-label", title);
    });
  }

  new ResizeObserver(resize).observe(canvas);
  setSound();
  setMode("ready");
  resize();
  requestAnimationFrame(frame);
})();

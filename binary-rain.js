// Cache each trail as a tile so a frame only needs a few blits per column.
const binaryRain = (() => {
  const canvas = document.getElementById('binaryRain');
  const ctx = canvas.getContext('2d');
  let columns = [], width, height, ratio, frame, last, elapsed = 0;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let active = false, moving = false;

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    ratio = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    let seed = 4123;
    const random = () => ((seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296);
    columns = [];
    for (let x = 3; x < width;) {
      const depth = random();
      const size = depth < .5 ? 8 : depth < .89 ? 12 : 19;
      const step = size + 4;
      const rows = 14 + Math.floor(random() * 24);
      const gapRows = 2 + Math.floor(random() * (depth < .5 ? 6 : 16));
      const period = step * (rows + gapRows);
      const bits = Array.from({length: rows + gapRows}, () => random() < .5 ? '0' : '1');
      const tile = document.createElement('canvas');
      tile.width = 20 * ratio;
      tile.height = Math.ceil(period * ratio);
      const ink = tile.getContext('2d');
      ink.scale(ratio, ratio);
      ink.font = size + 'px ' + fontFamily;
      if (depth < .5) ink.filter = 'blur(0.55px)';
      const amber = random() < .13;
      for (let row = 1; row < rows; row++) {
        const tail = Math.pow(row / rows, 1.7);
        ink.globalAlpha = (.16 + .8 * depth) * (.14 + tail * .86) * (.65 + random() * .35);
        ink.fillStyle = amber && row >= rows - 3 ? '#dfae71' : '#c9cdce';
        ink.fillText(bits[row], 2, row * step);
      }
      columns.push({x, tile, bits, period, step, size, phase: random() * period,
        speed: 5 + depth * 16 + random() * 5});
      x += size + 3 + random() ** 3 * 22 + (size === 19 ? 6 : 0);
    }
    draw();
  }

  function rainBrightness(seconds) {
    if (reducedMotion.matches) return .44;
    const phase = seconds % 8;
    const rising = phase < 3;
    const progress = rising ? phase / 3 : (phase - 3) / 5;
    const eased = progress ** 2 * (3 - 2 * progress);
    const low = seconds < 3 ? 0 : .25;
    const peak = .5;
    return rising ? low + (peak - low) * eased : peak - (peak - low) * eased;
  }

  function draw() {
    const brightness = rainBrightness(elapsed);
    ctx.globalAlpha = brightness;
    ctx.clearRect(0, 0, width, height);
    const cycle = Math.floor(elapsed / 13);
    const age = elapsed % 13 - 6;
    const blend = Math.max(0, Math.min(1, age / 1.2, (3 - age) / 1.2));
    const strength = blend * blend * (3 - 2 * blend);
    const start = Math.floor(columns.length * (.08 + (cycle * .113 % .24)));
    const bandY = height * (.63 + (cycle * .071 % .2));
    for (const [index, col] of columns.entries()) {
      let offset = (col.phase + elapsed * col.speed) % col.period;
      const aligned = strength && index >= start && index < start + 6;
      let baseline, bit;
      if (aligned) {
        // Track the same glyph throughout the event so it settles and releases smoothly.
        const atStart = col.phase + (cycle * 13 + 6) * col.speed;
        const row = Math.round((bandY - atStart) / col.step);
        bit = col.bits[((row % col.bits.length) + col.bits.length) % col.bits.length];
        baseline = atStart + row * col.step + age * col.speed;
        const shift = (bandY - baseline) * strength;
        offset += shift;
        baseline += shift;
      }
      for (let y = offset - 2 * col.period; y < height; y += col.period) {
        if (y + col.period > 0) ctx.drawImage(col.tile, col.x, y, 20, col.period);
      }
      if (aligned) {
        ctx.globalAlpha = brightness * strength * .8;
        ctx.fillStyle = '#d8c7ac';
        ctx.font = col.size + 'px ' + fontFamily;
        ctx.fillText(bit, col.x + 2, baseline);
        ctx.globalAlpha = brightness;
      }
    }
  }

  const fontFamily = getComputedStyle(document.documentElement).fontFamily;
  function tick(now) {
    if (last !== undefined) elapsed += (now - last) / 1000;
    last = now;
    draw();
    frame = requestAnimationFrame(tick);
  }
  new ResizeObserver(() => { if (active) resize(); }).observe(canvas);
  return {
    update(visible, animate) {
      const entering = visible && !active;
      if (entering) elapsed = 0;
      active = visible && Boolean(ctx);
      canvas.hidden = !active;
      if (active && (width !== canvas.clientWidth || height !== canvas.clientHeight)) resize();
      else if (active) draw();
      const run = active && animate;
      if (run === moving) return;
      moving = run;
      if (run) frame = requestAnimationFrame(tick);
      else { cancelAnimationFrame(frame); last = undefined; }
    }
  };
})();

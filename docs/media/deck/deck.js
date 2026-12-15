// Fills each [data-shot] frame with its light capture and, over it, its dark capture cut along a
// wave that runs from left to right, so each mode keeps whole lines of the note. The frame's own
// data-split, or the body's, describes the wave (see below); "diag ..." is a straight diagonal cut,
// and "light" or "dark" shows one mode.
// data-src="light.jpg dark.jpg" names the files; otherwise captures/<shot>-light|dark.jpg.
// data-crop="x y w" (capture css px) and data-full (capture width in css px) place the picture.
for (const el of document.querySelectorAll("[data-shot]")) {
  const [light, dark] = el.dataset.src ? el.dataset.src.split(" ") : [`captures/${el.dataset.shot}-light.jpg`, `captures/${el.dataset.shot}-dark.jpg`];
  const full = Number(el.dataset.full || 470);
  const [cx, cy, cw] = (el.dataset.crop || `0 0 ${full}`).split(" ").map(Number);
  const scale = el.clientWidth / cw;
  const layers = [light, dark].map((src) => {
    const layer = document.createElement("div");
    layer.className = "layer";
    const img = document.createElement("img");
    img.src = src;
    img.style.width = full * scale + "px";
    img.style.left = -cx * scale + "px";
    img.style.top = -cy * scale + "px";
    layer.append(img);
    el.prepend(layer);
    return layer;
  });
  el.prepend(layers[0]);
  const spec = el.dataset.split || document.body.dataset.split;
  if (!spec || spec === "light") { layers[1].remove(); continue; }
  if (spec === "dark") continue;
  if (spec.startsWith("diag ")) {
    // "diag xTop xBottom": a straight cut across the frame, dark to its right. For the hero.
    const [, xt, xb] = spec.split(" ");
    const h = el.offsetHeight;
    layers[1].style.clipPath = `polygon(${xt}px 0, 4000px 0, 4000px ${h}px, ${xb}px ${h}px)`;
    continue;
  }
  // "y amplitude wavelength phase side": a sine wave running left to right. y is where its middle
  // sits, in slide pixels (in the frame's own pixels with data-local); phase is in turns; side is
  // the part that is dark, "below" or "above".
  const [y, amp, len, phase, side] = spec.split(" ");
  const local = el.dataset.split !== undefined && el.dataset.local !== undefined;
  const r = el.getBoundingClientRect();
  const w = el.offsetWidth, h = el.offsetHeight;
  const pts = [];
  for (let x = -2; x <= w + 2; x += 2) {
    const gx = local ? x : x + r.left;
    const wy = Number(y) + Number(amp) * Math.sin(2 * Math.PI * (gx / Number(len) + Number(phase))) - (local ? 0 : r.top);
    pts.push(`${x}px ${wy.toFixed(1)}px`);
  }
  const edge = side === "above" ? -20 : h + 20;
  layers[1].style.clipPath = `polygon(${pts.join(", ")}, ${w + 2}px ${edge}px, -2px ${edge}px)`;
}

// Fills each [data-shot] frame with its light capture and, over it, its dark capture cut along a
// straight diagonal. The frame's own data-split, or the body's, is "diag" (below), "light" or
// "dark" (one mode only).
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
  // "diag" cuts the frame from its top right corner to its bottom left, dark on the lower right.
  const w = el.offsetWidth, h = el.offsetHeight;
  layers[1].style.clipPath = `polygon(${w}px 0, ${w}px ${h}px, 0 ${h}px)`;
}

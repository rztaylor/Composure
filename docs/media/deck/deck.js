// Fills each [data-shot] frame with its light capture and, over it, its dark capture cut along a
// diagonal. The frame's own data-split, or the body's, is "xTop xBottom side": the line's x at
// the top and bottom of the slide (or of the frame, with data-local) and the side that is dark.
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
  const [xt, xb, side] = spec.split(" ");
  const r = el.getBoundingClientRect();
  const local = el.dataset.split !== undefined && el.dataset.local !== undefined;
  const H = local ? r.height : 760;
  const at = (y) => Number(xt) + (Number(xb) - Number(xt)) * (y / H);
  const x0 = local ? at(0) : at(r.top) - r.left;
  const x1 = local ? at(r.height) : at(r.bottom) - r.left;
  const far = side === "left" ? -4000 : 4000;
  layers[1].style.clipPath = `polygon(${x0}px 0, ${far}px 0, ${far}px ${r.height}px, ${x1}px ${r.height}px)`;
}

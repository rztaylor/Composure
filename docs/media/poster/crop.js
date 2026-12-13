// Places each capture inside its frame: data-crop="x y w" in window CSS pixels
// (the capture is 2x, so 2560 px wide for 1280 CSS px; phones 430 CSS px).
for (const el of document.querySelectorAll(".crop")) {
  const [x, y, w] = el.dataset.crop.split(" ").map(Number);
  const img = el.querySelector("img");
  const full = Number(el.dataset.full || 1280);
  const scale = el.clientWidth / w;
  img.style.width = full * scale + "px";
  img.style.left = -x * scale + "px";
  img.style.top = -y * scale + "px";
}

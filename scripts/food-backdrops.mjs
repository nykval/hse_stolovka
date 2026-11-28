import sharp from "sharp";

// A CSS mask lets a menu photo with a plain studio background float over
// the replacement card. Only the background connected to an edge is keyed.
async function dishMask(photo, corners) {
  const background = corners[0];
  if (!corners.every((corner) => corner.every((v, i) => Math.abs(v - background[i]) < 7))) return "";

  const { data, info } = await photo.clone().resize({ width: 192 })
    .toColourspace("srgb").removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const alpha = Buffer.alloc(width * height, 255);
  const seen = new Uint8Array(alpha.length);
  const pending = [];
  const [red, green, blue] = background;
  const brightness = red + green + blue;
  function visit(pixel) {
    if (seen[pixel]) return;
    seen[pixel] = 1;
    const start = pixel * 3;
    const r = data[start], g = data[start + 1], b = data[start + 2];
    const distance = Math.max(Math.abs(r - red), Math.abs(g - green), Math.abs(b - blue));
    // Include soft shadows that retain the backdrop's colour.
    const shade = Math.min(1, (r + g + b) / Math.max(1, brightness));
    const shadowDistance = Math.max(Math.abs(r - red * shade), Math.abs(g - green * shade), Math.abs(b - blue * shade));
    const difference = Math.min(distance, 3 * shadowDistance);
    if (difference > 40) return;
    alpha[pixel] = Math.max(0, Math.round((difference - 7) * 255 / 33));
    pending.push(pixel);
  }
  for (let x = 0; x < width; x++) {
    visit(x);
    visit(alpha.length - width + x);
  }
  for (let y = 0; y < height; y++) {
    visit(y * width);
    visit(y * width + width - 1);
  }
  while (pending.length) {
    const i = pending.pop();
    if (i % width > 0) visit(i - 1);
    if (i % width < width - 1) visit(i + 1);
    if (i >= width) visit(i - width);
    if (i < alpha.length - width) visit(i + width);
  }
  const mask = await sharp({ create: { width, height, channels: 3, background: "white" } })
    .joinChannel(alpha, { raw: { width, height, channels: 1 } }).png({ palette: true, colours: 16, dither: 0 }).toBuffer();
  return `;--dish-mask:url("data:image/png;base64,${mask.toString("base64")}")`;
}

// Only the corners contribute to the backdrop. A plate touching the middle of
// an edge must not leave a horizontal or vertical stripe outside the photo.
export async function photoBackdrop(path, filename, includeDishMask = false) {
  const photo = sharp(path);
  const { width, height } = await photo.metadata();
  const patch = Math.max(1, Math.round(Math.min(width, height) * 0.025));
  async function corner(left, top) {
    const pixel = await photo.clone()
      .extract({ left, top, width: patch, height: patch })
      .resize(1, 1)
      .toColourspace("srgb")
      .removeAlpha()
      .raw()
      .toBuffer();
    return pixel;
  }
  const corners = await Promise.all([
    corner(0, 0), corner(width - patch, 0),
    corner(0, height - patch), corner(width - patch, height - patch),
  ]);
  // The small, smoothly shaded background only shows where the fully visible
  // photograph leaves room in a fixed-size thumbnail or a short viewport.
  const background = await sharp(Buffer.concat(corners), {
    raw: { width: 2, height: 2, channels: 3 },
  })
    .resize(32, 32, { kernel: "linear" })
    .webp({ lossless: true })
    .toBuffer();
  const mask = includeDishMask ? await dishMask(photo, corners) : "";
  return `img[src$="/${filename}.webp"]{--photo-ratio:${width}/${height};background-image:url("data:image/webp;base64,${background.toString("base64")}")${mask}}`;
}

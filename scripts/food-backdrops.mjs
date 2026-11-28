import sharp from "sharp";

export async function photoBackdrop(path, id, filename) {
  const photo = sharp(path);
  const { width, height } = await photo.metadata();
  if (width !== 1000 || height !== 675) {
    throw new Error(`Expected a 1000 × 675 menu photo for ${id}, got ${width} × ${height}`);
  }
  const patch = Math.max(1, Math.round(Math.min(width, height) * 0.025));
  const corner = await photo.extract({ left: 0, top: 0, width: patch, height: patch })
    .resize(1, 1)
    .toColourspace("srgb")
    .removeAlpha()
    .raw()
    .toBuffer();
  const swatch = corner.toString("hex");
  return `img[src$="/${filename}.webp"]{--photo-ratio:${width}/${height};background-color:#${swatch}}\n` +
    `[data-id="${id}"]{--dish-swatch:#${swatch}}`;
}

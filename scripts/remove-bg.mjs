import sharp from "sharp";

const input = process.argv[2] || "public/2.png";
const output = process.argv[3] || "public/2-transparent.png";
const threshold = parseInt(process.argv[4] || "240", 10); // 0-255; higher removes near-white

async function removeWhiteBackground() {
  const { data, info } = await sharp(input)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    // If pixel is near white, make it transparent
    if (r >= threshold && g >= threshold && b >= threshold) {
      data[i + 3] = 0; // alpha channel
    }
  }

  await sharp(data, {
    raw: {
      width: info.width,
      height: info.height,
      channels: 4,
    },
  })
    .png()
    .toFile(output);

  console.log(`Saved transparent logo to ${output}`);
}

removeWhiteBackground().catch((err) => {
  console.error("Failed to remove background:", err);
  process.exit(1);
});
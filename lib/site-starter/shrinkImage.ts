// Shrinks a photo in the browser before upload, so phone photos stay small and the form doesn't time out.
// Netlify Forms accepts up to 8 MB per submission, so each image is kept well under 1 MB.

const MAX_SIDE = 1600;
const QUALITY = 0.82;

export async function shrinkImage(file: File, maxSide = MAX_SIDE): Promise<File> {
  // SVG logos and small files go through as they are.
  if (file.type === "image/svg+xml" || file.size < 300_000) return file;

  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Could not read image"));
      el.src = url;
    });

    const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.round(img.naturalWidth * scale);
    const h = Math.round(img.naturalHeight * scale);

    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;

    // PNGs may have see-through backgrounds (common for logos), so keep them as PNG.
    const keepPng = file.type === "image/png";
    if (!keepPng) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, w, h);
    }
    ctx.drawImage(img, 0, 0, w, h);

    const type = keepPng ? "image/png" : "image/jpeg";
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, QUALITY));
    if (!blob || blob.size >= file.size) return file;

    const base = file.name.replace(/\.[^.]+$/, "");
    return new File([blob], `${base}.${keepPng ? "png" : "jpg"}`, { type });
  } catch {
    return file;
  } finally {
    URL.revokeObjectURL(url);
  }
}

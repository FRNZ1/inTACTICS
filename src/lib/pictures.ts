const readFile = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Not a readable picture'));
    image.src = src;
  });

/** Reads a picture as data URL and shrinks it until it fits. Transparent backgrounds stay transparent. */
export async function readPicture(file: File, maxLength: number): Promise<string> {
  const original = await readFile(file);
  const image = await loadImage(original);
  if (original.length <= maxLength) return original;

  const width = image.naturalWidth || 1200;
  const height = image.naturalHeight || 800;
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d')!;
  let scale = Math.min(1, 1600 / Math.max(width, height));
  let smallest = '';
  for (let round = 0; round < 12; round += 1, scale *= 0.8) {
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    // Browsers without WebP export answer with PNG here, which also keeps transparency.
    for (const quality of [0.86, 0.72]) {
      smallest = canvas.toDataURL('image/webp', quality);
      if (smallest.length <= maxLength) return smallest;
    }
  }
  return smallest;
}

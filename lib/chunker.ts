export function chunkText(text: string, chunkSize = 1000) {
  const chunks: string[] = [];

  let index = 0;

  while (index < text.length) {
    chunks.push(text.slice(index, index + chunkSize));
    index += chunkSize;
  }

  return chunks;
}
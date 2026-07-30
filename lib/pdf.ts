import { PdfReader } from "pdfreader";

export async function extractPDFText(buffer: Buffer): Promise<string> {
  return new Promise((resolve, reject) => {
    let text = "";

    new PdfReader().parseBuffer(buffer, (err, item) => {
      if (err) {
        reject(err);
        return;
      }

      if (!item) {
        resolve(text);
        return;
      }

      if (item.text) {
        text += item.text + " ";
      }
    });
  });
}
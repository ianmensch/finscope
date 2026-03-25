/**
 * Translate text using free Google Translate endpoint.
 * Falls back gracefully if the API is unavailable.
 */
export async function translateText(
  text: string,
  targetLang: string = "ko",
  sourceLang: string = "auto",
): Promise<string> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_TRANSLATE_BASE_URL;
    const url = `${baseUrl}/translate_a/single?client=gtx&sl=${sourceLang}&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`;

    const response = await fetch(url);

    if (!response.ok) {
      return text; // Return original text on failure
    }

    const data = await response.json();

    // Google Translate returns nested arrays: [[["translated text","original text",null,null,10]]]
    if (Array.isArray(data) && Array.isArray(data[0])) {
      return data[0]
        .filter((segment: unknown[]) => segment && segment[0])
        .map((segment: unknown[]) => segment[0] as string)
        .join("");
    }

    return text;
  } catch {
    return text; // Return original text on error
  }
}

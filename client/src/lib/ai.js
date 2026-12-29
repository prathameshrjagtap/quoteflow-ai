/**
 * AI features are disabled for launch.
 *
 * Previously these called OpenAI directly from the browser with a
 * VITE_-prefixed key, which is bundled into the public JS and can be
 * extracted and spent by anyone. Do not re-enable until calls go through
 * a server-side proxy (e.g. a Supabase Edge Function) with the key kept
 * server-side only.
 */

const DISABLED = "AI features are currently disabled.";

export async function suggestPrice() {
  throw new Error(DISABLED);
}

export async function generateItemDescription() {
  throw new Error(DISABLED);
}

export async function generateQuoteSummary() {
  throw new Error(DISABLED);
}

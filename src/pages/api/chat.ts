import type { APIRoute } from 'astro';
import { buildSystemPrompt } from '../../lib/ai-context';

// This endpoint runs on demand (Vercel Function), while every page stays static.
export const prerender = false;

const DEFAULT_MODEL = 'gemini-3.1-flash-lite';
const MAX_MESSAGES = 8;
const MAX_MESSAGE_CHARS = 800;
const MAX_BODY_BYTES = 16_000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT = 20;

type ChatRole = 'user' | 'assistant';

interface ChatMessage {
  role: ChatRole;
  content: string;
}

const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const bucket = rateBuckets.get(ip);

  if (!bucket || bucket.resetAt <= now) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    // Keep the map from growing forever on a warm serverless instance.
    if (rateBuckets.size > 500) {
      for (const [key, value] of rateBuckets) {
        if (value.resetAt <= now) rateBuckets.delete(key);
      }
    }
    return false;
  }

  bucket.count += 1;
  return bucket.count > RATE_LIMIT;
}

function json(body: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...headers,
    },
  });
}

// Keep the chat UI clean even if the model slips in markdown.
function cleanReply(text: string): string {
  return text
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/__(.+?)__/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^>\s?/gm, '')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '$1 ($2)')
    .trim();
}

function parseMessages(value: unknown): ChatMessage[] | null {
  if (!Array.isArray(value) || value.length === 0) return null;

  const messages: ChatMessage[] = [];
  for (const item of value.slice(-MAX_MESSAGES)) {
    if (!item || typeof item !== 'object') return null;
    const role = (item as { role?: unknown }).role;
    const content = (item as { content?: unknown }).content;
    if (role !== 'user' && role !== 'assistant') return null;
    if (typeof content !== 'string') return null;

    const text = content.trim();
    if (!text || text.length > MAX_MESSAGE_CHARS) return null;
    messages.push({ role, content: text });
  }

  // Gemini expects the conversation to start with the user.
  while (messages.length > 0 && messages[0].role !== 'user') messages.shift();

  if (messages.length === 0) return null;
  if (messages[messages.length - 1].role !== 'user') return null;

  return messages;
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const runtimeEnv = typeof process !== 'undefined' ? process.env : {};
  const apiKey = runtimeEnv.GEMINI_API_KEY;
  const model = (runtimeEnv.GEMINI_MODEL || DEFAULT_MODEL).trim();

  if (!apiKey) {
    return json(
      { error: 'AI assistant abhi configure nahi hua hai. Please email sahilchauhan482@gmail.com.' },
      503,
    );
  }

  let ip = 'unknown';
  try {
    ip = clientAddress || 'unknown';
  } catch {
    // clientAddress can throw when the request has no socket address.
  }

  if (isRateLimited(ip)) {
    return json(
      { error: 'Bahut zyada messages aa gaye hain. Thoda 10 minute baad try karein, ya email karein.' },
      429,
      { 'Retry-After': '600' },
    );
  }

  const contentLength = Number(request.headers.get('content-length') || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return json({ error: 'Request bahut badi hai.' }, 413);
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return json({ error: 'Request read nahi ho payi.' }, 400);
  }

  if (rawBody.length > MAX_BODY_BYTES) {
    return json({ error: 'Request bahut badi hai.' }, 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return json({ error: 'Invalid JSON body.' }, 400);
  }

  const messages = parseMessages((body as { messages?: unknown })?.messages);
  if (!messages) {
    return json({ error: 'Messages missing ya invalid hain.' }, 400);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25_000);

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: buildSystemPrompt() }] },
          contents: messages.map((m) => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: m.content }],
          })),
          generationConfig: {
            temperature: 0.6,
            topP: 0.9,
            maxOutputTokens: 500,
          },
        }),
        signal: controller.signal,
      },
    );

    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      console.error(
        `[portfolio-chat] Gemini ${response.status} (model: ${model}):`,
        errorText.slice(0, 300),
      );

      if (response.status === 429) {
        return json(
          { error: 'AI par abhi load zyada hai. Please ek minute baad try karein ya email karein.' },
          429,
          { 'Retry-After': '60' },
        );
      }

      return json(
        { error: 'AI assistant abhi available nahi hai. Please email sahilchauhan482@gmail.com.' },
        502,
      );
    }

    const data = (await response.json()) as {
      promptFeedback?: { blockReason?: string };
      candidates?: Array<{
        finishReason?: string;
        content?: { parts?: Array<{ text?: string; thought?: boolean }> };
      }>;
    };

    if (data.promptFeedback?.blockReason) {
      return json(
        { error: 'Main is sawaal ka jawab nahi de sakta. Kripya professional background ke baare me poochhein.' },
        200,
      );
    }

    const candidate = data.candidates?.[0];
    const rawReply = candidate?.content?.parts
      ?.filter((part) => !part.thought)
      .map((part) => part.text || '')
      .join('')
      .trim();
    const reply = rawReply ? cleanReply(rawReply) : '';

    if (!reply) {
      if (candidate?.finishReason === 'SAFETY' || candidate?.finishReason === 'BLOCKLIST') {
        return json(
          { error: 'Main is sawaal ka jawab nahi de sakta. Kripya professional background ke baare me poochhein.' },
          200,
        );
      }
      return json(
        { error: 'AI ne koi jawab nahi diya. Please dobara try karein ya email karein.' },
        502,
      );
    }

    return json({ reply, model });
  } catch (error) {
    const aborted = error instanceof Error && error.name === 'AbortError';
    console.error('[portfolio-chat] request failed:', error instanceof Error ? error.message : error);
    return json(
      {
        error: aborted
          ? 'AI response me zyada time laga. Please dobara try karein.'
          : 'AI assistant se connect nahi ho paaya. Please email sahilchauhan482@gmail.com.',
      },
      504,
    );
  } finally {
    clearTimeout(timeout);
  }
};

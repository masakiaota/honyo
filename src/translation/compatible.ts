import type { ApiKeys } from '../config/types.ts';

export function compatibleBaseUrl(value = ''): string {
  const invalid = new Error('Enter an HTTPS base URL or a loopback HTTP URL ending in /v1.');
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw invalid;
  }
  const loopback = ['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname);
  if (
    (url.protocol !== 'https:' && !(loopback && url.protocol === 'http:')) ||
    url.username ||
    url.password ||
    url.search ||
    url.hash
  )
    throw invalid;
  const path = url.pathname.replace(/\/+$/, '');
  if (!path || path.endsWith('/chat/completions')) throw invalid;
  return url.origin + path;
}

export async function compatibleText(
  base: string | undefined,
  saved: ApiKeys['compatible'],
  model: string,
  instructions: string,
  input: string,
  signal?: AbortSignal,
): Promise<string> {
  const endpoint = compatibleBaseUrl(base);
  const headers = new Headers({ 'Content-Type': 'application/json' });
  if (saved?.baseUrl === endpoint && saved.key) headers.set('Authorization', `Bearer ${saved.key}`);
  const timeout = AbortSignal.timeout(90000);
  const requestSignal = signal ? AbortSignal.any([signal, timeout]) : timeout;
  try {
    const response = await fetch(endpoint + '/chat/completions', {
      method: 'POST',
      headers,
      signal: requestSignal,
      redirect: 'error',
      body: JSON.stringify({
        model,
        stream: false,
        messages: [
          { role: 'system', content: instructions },
          { role: 'user', content: input },
        ],
      }),
    });
    if (response.status === 401 || response.status === 403)
      throw new Error('Authentication failed. Check the API key saved for this base URL.');
    if (!response.ok)
      throw new Error(
        `Chat Completions returned HTTP ${response.status}. Check the base URL and model ID.`,
      );
    const data = (await response.json()) as {
      choices?: { message?: { content?: unknown } }[];
    } | null;
    const text = data?.choices?.[0]?.message?.content;
    if (typeof text !== 'string' || !text.trim())
      throw new Error('No text in the Chat Completions response.');
    return text;
  } catch (error) {
    signal?.throwIfAborted();
    if (timeout.aborted) throw new Error('The model server timed out.');
    if (error instanceof SyntaxError) throw new Error('Invalid JSON from the model server.');
    if (error instanceof TypeError)
      throw new Error(
        'Cannot reach the model server. Check its address and port. Redirects are not followed.',
      );
    throw error;
  }
}

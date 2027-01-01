import { afterEach, expect, it, vi } from 'vitest';
import { compatibleBaseUrl, compatibleText } from './compatible.ts';

afterEach(() => vi.restoreAllMocks());

it.each([
  '',
  'not a URL',
  'http://example.org/v1',
  'https://user@localhost/v1',
  'http://localhost.example.org/v1',
  'http://localhost:8080/v1?key=x',
  'https://example.org/v1/chat/completions',
])('rejects an invalid base URL (%s)', value => {
  expect(() => compatibleBaseUrl(value)).toThrow(/base URL/);
});

it('binds an optional key to one normalized URL, including the path', async () => {
  const send = vi
    .spyOn(globalThis, 'fetch')
    .mockImplementation(() =>
      Promise.resolve(Response.json({ choices: [{ message: { content: 'ok' } }] })),
    );
  const baseUrl = 'http://[::1]:1234/v1';
  for (const base of [baseUrl + '/', baseUrl + '/other', 'http://[::1]:8888/v1']) {
    await compatibleText(base, { baseUrl, key: 'sample' }, 'model', 'translate', 'hello');
  }
  expect(
    send.mock.calls.map(([, init]) => new Headers(init?.headers).get('authorization')),
  ).toEqual(['Bearer sample', null, null]);
});

it.each([401, 403, 404, 503])(
  'reports HTTP %i without retrying or exposing a response body',
  async status => {
    const send = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response('private detail', { status }));
    await expect(
      compatibleText('https://example.org/v1', undefined, 'model', 'translate', 'text'),
    ).rejects.toThrow(
      status === 401 || status === 403 ? /Authentication failed/ : new RegExp('HTTP ' + status),
    );
    expect(send).toHaveBeenCalledTimes(1);
  },
);

it('distinguishes an unreachable server from an aborted translation', async () => {
  vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('failed'));
  const run = (signal?: AbortSignal): Promise<string> =>
    compatibleText('http://localhost:8080/v1', undefined, 'model', 'translate', 'hello', signal);
  await expect(run()).rejects.toThrow(/Cannot reach/);
  await expect(run(AbortSignal.abort())).rejects.toMatchObject({ name: 'AbortError' });
});

import { expect, it } from 'vitest';
import { localDirection, validateLocalInput, validateLocalOutput } from './model.ts';
it.each([
  ['Please save your work.', 'English', 'Japanese'],
  ['保存してください。', 'Japanese', 'English'],
  ['設定', 'Japanese', 'English'],
  ['Run `設定` now.', 'English', 'Japanese'],
  ['GitHub の Releases ページを開く', 'Japanese', 'English'],
  ['`https://example.com`を開いてください。', 'Japanese', 'English'],
  [
    'Removed the script-based language check. UI text such as あ no longer triggers a false error.',
    'English',
    'Japanese',
  ],
])('detects prose direction for %s', (text, sourceLanguage, targetLanguage) => {
  expect(localDirection(text, 'Japanese', 'English')).toEqual({ sourceLanguage, targetLanguage });
  expect(localDirection(text, 'English', 'Japanese')).toEqual({ sourceLanguage, targetLanguage });
});
it('rejects unsupported language settings', () => {
  expect(() => localDirection('Hello', 'French', 'Japanese')).toThrow();
  expect(() => localDirection('Hello', 'English', 'English')).toThrow();
});
it('allows long input and rejects blank input', () => {
  expect(() => validateLocalInput('a'.repeat(4096))).not.toThrow();
  expect(() => validateLocalInput('   ')).toThrow();
});
it('rejects empty and looping output', () => {
  expect(() => validateLocalOutput('')).toThrow();
  expect(() => validateLocalOutput('This is a repeated phrase.'.repeat(5))).toThrow();
  expect(() => validateLocalOutput('Not everyone agrees.')).not.toThrow();
});

it('allows UI literals in English output', () => {
  const source =
    'タスクバーの IME の表示がずっと「A」のまま Meltype が Windows の IME を OFF にしているためです。';
  expect(() =>
    validateLocalOutput(
      'The taskbar IME shows "A" because Meltype turns Windows IME OFF. The mode is shown by "あ"/"A".',
      source,
    ),
  ).not.toThrow();
  expect(() =>
    validateLocalOutput('Right-click the tray icon and adjust "自動判定の強さ".', source),
  ).not.toThrow();
});

it('does not accept damaged URLs as successful translations', () => {
  expect(() => validateLocalOutput('サイト', 'Visit https://example.com')).toThrow();
});

it.each([
  [
    '{"url":"https://example.com","label":"Hello"}',
    '{"url":"https://example.com","label":"こんにちは"}',
  ],
  ['Open `https://example.com`.', '「https://example.com」を開く。'],
])('does not treat delimiters around a URL as part of it: %s', (source, translation) => {
  expect(() => validateLocalOutput(translation, source)).not.toThrow();
});

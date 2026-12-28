import { expect, it } from 'vitest';
import { localDirection, validateLocalInput, validateLocalOutput } from './model.ts';
it.each([
  ['Please save your work.', 'English', 'Japanese'],
  ['保存してください。', 'Japanese', 'English'],
  ['設定', 'Japanese', 'English'],
  ['`https://example.com`を開いてください。', 'Japanese', 'English'],
  ['GitHub の Releases ページを開く', 'Japanese', 'English'],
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

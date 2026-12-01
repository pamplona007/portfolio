import { describe, expect, it } from 'vitest';
import { buildContactMailto } from '@/utils/contact';
import { getYear } from '@/utils/date';

describe('contact mailto', () => {
  it('encodes the subject and body for the configured recipient', () => {
    const url = buildContactMailto(
      { name: 'Ana', email: 'ana@example.com', message: 'Olá & obrigado' },
      'lucas@example.com',
    );

    expect(url.startsWith('mailto:lucas@example.com?')).toBe(true);
    expect(url).toContain('subject=Portfolio%20contact%20%E2%80%94%20Ana');
    expect(url).toContain('body=Name%3A%20Ana%0AEmail%3A%20ana%40example.com%0A%0AOl%C3%A1%20%26%20obrigado');
  });
});

describe('date year', () => {
  it('reads the calendar year without shifting for the local timezone', () => {
    expect(getYear('2022-01-01')).toBe(2022);
    expect(getYear('2025-12-31T23:00:00.000Z')).toBe(2025);
  });
});

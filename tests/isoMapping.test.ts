import { describe, it, expect } from 'vitest';
import { numericToAlpha2, ISO_NUMERIC_TO_ALPHA2 } from '../src/utils/isoMapping';

describe('numericToAlpha2', () => {
  it('maps France numeric code to FR', () => {
    expect(numericToAlpha2(250)).toBe('FR');
    expect(numericToAlpha2('250')).toBe('FR');
  });

  it('maps USA numeric code to US', () => {
    expect(numericToAlpha2(840)).toBe('US');
  });

  it('maps Brazil numeric code to BR with zero-padding', () => {
    expect(numericToAlpha2(76)).toBe('BR');
    expect(numericToAlpha2('76')).toBe('BR');
  });

  it('maps Japan numeric code to JP', () => {
    expect(numericToAlpha2(392)).toBe('JP');
  });

  it('returns undefined for unknown code', () => {
    expect(numericToAlpha2(999)).toBeUndefined();
  });

  it('handles string numeric codes with leading zeros', () => {
    expect(numericToAlpha2('036')).toBe('AU');
  });

  it('maps all codes to 2-character strings', () => {
    Object.values(ISO_NUMERIC_TO_ALPHA2).forEach(alpha2 => {
      expect(alpha2).toHaveLength(2);
    });
  });
});

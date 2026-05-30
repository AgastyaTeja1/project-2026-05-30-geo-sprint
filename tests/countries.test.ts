import { describe, it, expect } from 'vitest';
import { COUNTRIES, getCountryById, getCountriesByContinent } from '../src/data/countries';

describe('COUNTRIES data', () => {
  it('has at least 50 countries', () => {
    expect(COUNTRIES.length).toBeGreaterThanOrEqual(50);
  });

  it('all countries have required fields', () => {
    COUNTRIES.forEach(c => {
      expect(c.id).toBeTruthy();
      expect(c.name).toBeTruthy();
      expect(c.capital).toBeTruthy();
      expect(c.flag).toBeTruthy();
      expect(c.continent).toBeTruthy();
      expect(c.isoNumeric).toBeTruthy();
    });
  });

  it('all IDs are unique', () => {
    const ids = COUNTRIES.map(c => c.id);
    const unique = new Set(ids);
    expect(unique.size).toBe(COUNTRIES.length);
  });

  it('all flags are emoji (length > 0)', () => {
    COUNTRIES.forEach(c => {
      expect(c.flag.length).toBeGreaterThan(0);
    });
  });

  it('has countries from all 6 continents', () => {
    const continents = new Set(COUNTRIES.map(c => c.continent));
    expect(continents.has('Africa')).toBe(true);
    expect(continents.has('Asia')).toBe(true);
    expect(continents.has('Europe')).toBe(true);
    expect(continents.has('North America')).toBe(true);
    expect(continents.has('South America')).toBe(true);
    expect(continents.has('Oceania')).toBe(true);
  });

  it('major countries are present', () => {
    const ids = COUNTRIES.map(c => c.id);
    expect(ids).toContain('US');
    expect(ids).toContain('CN');
    expect(ids).toContain('DE');
    expect(ids).toContain('BR');
    expect(ids).toContain('IN');
    expect(ids).toContain('AU');
  });
});

describe('getCountryById', () => {
  it('finds France by ID', () => {
    const c = getCountryById('FR');
    expect(c).toBeDefined();
    expect(c?.name).toBe('France');
    expect(c?.capital).toBe('Paris');
  });

  it('returns undefined for unknown ID', () => {
    expect(getCountryById('XX')).toBeUndefined();
  });
});

describe('getCountriesByContinent', () => {
  it('returns all countries for All', () => {
    expect(getCountriesByContinent('All')).toHaveLength(COUNTRIES.length);
  });

  it('filters by continent correctly', () => {
    const european = getCountriesByContinent('Europe');
    expect(european.length).toBeGreaterThan(0);
    european.forEach(c => expect(c.continent).toBe('Europe'));
  });

  it('returns empty array for invalid continent', () => {
    expect(getCountriesByContinent('Antarctica')).toHaveLength(0);
  });
});

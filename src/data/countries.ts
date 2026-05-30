import type { Country } from '../types';

export const COUNTRIES: Country[] = [
  // Europe
  { id: 'FR', name: 'France', capital: 'Paris', flag: '🇫🇷', continent: 'Europe', isoNumeric: '250', mapEnabled: true },
  { id: 'DE', name: 'Germany', capital: 'Berlin', flag: '🇩🇪', continent: 'Europe', isoNumeric: '276', mapEnabled: true },
  { id: 'GB', name: 'United Kingdom', capital: 'London', flag: '🇬🇧', continent: 'Europe', isoNumeric: '826', mapEnabled: true },
  { id: 'IT', name: 'Italy', capital: 'Rome', flag: '🇮🇹', continent: 'Europe', isoNumeric: '380', mapEnabled: true },
  { id: 'ES', name: 'Spain', capital: 'Madrid', flag: '🇪🇸', continent: 'Europe', isoNumeric: '724', mapEnabled: true },
  { id: 'PT', name: 'Portugal', capital: 'Lisbon', flag: '🇵🇹', continent: 'Europe', isoNumeric: '620', mapEnabled: true },
  { id: 'NL', name: 'Netherlands', capital: 'Amsterdam', flag: '🇳🇱', continent: 'Europe', isoNumeric: '528', mapEnabled: true },
  { id: 'SE', name: 'Sweden', capital: 'Stockholm', flag: '🇸🇪', continent: 'Europe', isoNumeric: '752', mapEnabled: true },
  { id: 'NO', name: 'Norway', capital: 'Oslo', flag: '🇳🇴', continent: 'Europe', isoNumeric: '578', mapEnabled: true },
  { id: 'PL', name: 'Poland', capital: 'Warsaw', flag: '🇵🇱', continent: 'Europe', isoNumeric: '616', mapEnabled: true },
  { id: 'CH', name: 'Switzerland', capital: 'Bern', flag: '🇨🇭', continent: 'Europe', isoNumeric: '756', mapEnabled: true },
  { id: 'GR', name: 'Greece', capital: 'Athens', flag: '🇬🇷', continent: 'Europe', isoNumeric: '300', mapEnabled: true },
  { id: 'RU', name: 'Russia', capital: 'Moscow', flag: '🇷🇺', continent: 'Europe', isoNumeric: '643', mapEnabled: true },
  { id: 'UA', name: 'Ukraine', capital: 'Kyiv', flag: '🇺🇦', continent: 'Europe', isoNumeric: '804', mapEnabled: true },
  { id: 'RO', name: 'Romania', capital: 'Bucharest', flag: '🇷🇴', continent: 'Europe', isoNumeric: '642', mapEnabled: true },
  { id: 'AT', name: 'Austria', capital: 'Vienna', flag: '🇦🇹', continent: 'Europe', isoNumeric: '040', mapEnabled: true },
  { id: 'BE', name: 'Belgium', capital: 'Brussels', flag: '🇧🇪', continent: 'Europe', isoNumeric: '056', mapEnabled: true },
  { id: 'DK', name: 'Denmark', capital: 'Copenhagen', flag: '🇩🇰', continent: 'Europe', isoNumeric: '208', mapEnabled: true },
  { id: 'FI', name: 'Finland', capital: 'Helsinki', flag: '🇫🇮', continent: 'Europe', isoNumeric: '246', mapEnabled: true },
  // Asia
  { id: 'CN', name: 'China', capital: 'Beijing', flag: '🇨🇳', continent: 'Asia', isoNumeric: '156', mapEnabled: true },
  { id: 'JP', name: 'Japan', capital: 'Tokyo', flag: '🇯🇵', continent: 'Asia', isoNumeric: '392', mapEnabled: true },
  { id: 'IN', name: 'India', capital: 'New Delhi', flag: '🇮🇳', continent: 'Asia', isoNumeric: '356', mapEnabled: true },
  { id: 'KR', name: 'South Korea', capital: 'Seoul', flag: '🇰🇷', continent: 'Asia', isoNumeric: '410', mapEnabled: true },
  { id: 'TH', name: 'Thailand', capital: 'Bangkok', flag: '🇹🇭', continent: 'Asia', isoNumeric: '764', mapEnabled: true },
  { id: 'VN', name: 'Vietnam', capital: 'Hanoi', flag: '🇻🇳', continent: 'Asia', isoNumeric: '704', mapEnabled: true },
  { id: 'ID', name: 'Indonesia', capital: 'Jakarta', flag: '🇮🇩', continent: 'Asia', isoNumeric: '360', mapEnabled: true },
  { id: 'TR', name: 'Turkey', capital: 'Ankara', flag: '🇹🇷', continent: 'Asia', isoNumeric: '792', mapEnabled: true },
  { id: 'SA', name: 'Saudi Arabia', capital: 'Riyadh', flag: '🇸🇦', continent: 'Asia', isoNumeric: '682', mapEnabled: true },
  { id: 'IL', name: 'Israel', capital: 'Jerusalem', flag: '🇮🇱', continent: 'Asia', isoNumeric: '376', mapEnabled: false },
  { id: 'PK', name: 'Pakistan', capital: 'Islamabad', flag: '🇵🇰', continent: 'Asia', isoNumeric: '586', mapEnabled: true },
  { id: 'BD', name: 'Bangladesh', capital: 'Dhaka', flag: '🇧🇩', continent: 'Asia', isoNumeric: '050', mapEnabled: false },
  { id: 'MY', name: 'Malaysia', capital: 'Kuala Lumpur', flag: '🇲🇾', continent: 'Asia', isoNumeric: '458', mapEnabled: true },
  { id: 'PH', name: 'Philippines', capital: 'Manila', flag: '🇵🇭', continent: 'Asia', isoNumeric: '608', mapEnabled: false },
  { id: 'KZ', name: 'Kazakhstan', capital: 'Astana', flag: '🇰🇿', continent: 'Asia', isoNumeric: '398', mapEnabled: true },
  { id: 'IQ', name: 'Iraq', capital: 'Baghdad', flag: '🇮🇶', continent: 'Asia', isoNumeric: '368', mapEnabled: true },
  { id: 'IR', name: 'Iran', capital: 'Tehran', flag: '🇮🇷', continent: 'Asia', isoNumeric: '364', mapEnabled: true },
  // Africa
  { id: 'EG', name: 'Egypt', capital: 'Cairo', flag: '🇪🇬', continent: 'Africa', isoNumeric: '818', mapEnabled: true },
  { id: 'NG', name: 'Nigeria', capital: 'Abuja', flag: '🇳🇬', continent: 'Africa', isoNumeric: '566', mapEnabled: true },
  { id: 'ZA', name: 'South Africa', capital: 'Pretoria', flag: '🇿🇦', continent: 'Africa', isoNumeric: '710', mapEnabled: true },
  { id: 'KE', name: 'Kenya', capital: 'Nairobi', flag: '🇰🇪', continent: 'Africa', isoNumeric: '404', mapEnabled: true },
  { id: 'ET', name: 'Ethiopia', capital: 'Addis Ababa', flag: '🇪🇹', continent: 'Africa', isoNumeric: '231', mapEnabled: true },
  { id: 'MA', name: 'Morocco', capital: 'Rabat', flag: '🇲🇦', continent: 'Africa', isoNumeric: '504', mapEnabled: true },
  { id: 'GH', name: 'Ghana', capital: 'Accra', flag: '🇬🇭', continent: 'Africa', isoNumeric: '288', mapEnabled: true },
  { id: 'TZ', name: 'Tanzania', capital: 'Dodoma', flag: '🇹🇿', continent: 'Africa', isoNumeric: '834', mapEnabled: true },
  { id: 'DZ', name: 'Algeria', capital: 'Algiers', flag: '🇩🇿', continent: 'Africa', isoNumeric: '012', mapEnabled: true },
  { id: 'SD', name: 'Sudan', capital: 'Khartoum', flag: '🇸🇩', continent: 'Africa', isoNumeric: '729', mapEnabled: true },
  { id: 'AO', name: 'Angola', capital: 'Luanda', flag: '🇦🇴', continent: 'Africa', isoNumeric: '024', mapEnabled: true },
  { id: 'MZ', name: 'Mozambique', capital: 'Maputo', flag: '🇲🇿', continent: 'Africa', isoNumeric: '508', mapEnabled: true },
  // North America
  { id: 'US', name: 'United States', capital: 'Washington D.C.', flag: '🇺🇸', continent: 'North America', isoNumeric: '840', mapEnabled: true },
  { id: 'CA', name: 'Canada', capital: 'Ottawa', flag: '🇨🇦', continent: 'North America', isoNumeric: '124', mapEnabled: true },
  { id: 'MX', name: 'Mexico', capital: 'Mexico City', flag: '🇲🇽', continent: 'North America', isoNumeric: '484', mapEnabled: true },
  { id: 'CU', name: 'Cuba', capital: 'Havana', flag: '🇨🇺', continent: 'North America', isoNumeric: '192', mapEnabled: false },
  { id: 'GT', name: 'Guatemala', capital: 'Guatemala City', flag: '🇬🇹', continent: 'North America', isoNumeric: '320', mapEnabled: false },
  // South America
  { id: 'BR', name: 'Brazil', capital: 'Brasília', flag: '🇧🇷', continent: 'South America', isoNumeric: '076', mapEnabled: true },
  { id: 'AR', name: 'Argentina', capital: 'Buenos Aires', flag: '🇦🇷', continent: 'South America', isoNumeric: '032', mapEnabled: true },
  { id: 'CO', name: 'Colombia', capital: 'Bogotá', flag: '🇨🇴', continent: 'South America', isoNumeric: '170', mapEnabled: true },
  { id: 'PE', name: 'Peru', capital: 'Lima', flag: '🇵🇪', continent: 'South America', isoNumeric: '604', mapEnabled: true },
  { id: 'CL', name: 'Chile', capital: 'Santiago', flag: '🇨🇱', continent: 'South America', isoNumeric: '152', mapEnabled: true },
  { id: 'VE', name: 'Venezuela', capital: 'Caracas', flag: '🇻🇪', continent: 'South America', isoNumeric: '862', mapEnabled: true },
  { id: 'EC', name: 'Ecuador', capital: 'Quito', flag: '🇪🇨', continent: 'South America', isoNumeric: '218', mapEnabled: true },
  { id: 'BO', name: 'Bolivia', capital: 'Sucre', flag: '🇧🇴', continent: 'South America', isoNumeric: '068', mapEnabled: true },
  // Oceania
  { id: 'AU', name: 'Australia', capital: 'Canberra', flag: '🇦🇺', continent: 'Oceania', isoNumeric: '036', mapEnabled: true },
  { id: 'NZ', name: 'New Zealand', capital: 'Wellington', flag: '🇳🇿', continent: 'Oceania', isoNumeric: '554', mapEnabled: true },
  { id: 'PG', name: 'Papua New Guinea', capital: 'Port Moresby', flag: '🇵🇬', continent: 'Oceania', isoNumeric: '598', mapEnabled: false },
];

export function getCountryById(id: string): Country | undefined {
  return COUNTRIES.find(c => c.id === id);
}

export function getCountriesByContinent(continent: string): Country[] {
  if (continent === 'All') return COUNTRIES;
  return COUNTRIES.filter(c => c.continent === continent);
}

export const CONTINENTS = ['All', 'Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania'] as const;

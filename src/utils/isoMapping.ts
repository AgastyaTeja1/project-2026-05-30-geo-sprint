// Maps ISO 3166-1 numeric codes (as used in world-atlas topojson) to alpha-2 codes
export const ISO_NUMERIC_TO_ALPHA2: Record<string, string> = {
  '004': 'AF', '008': 'AL', '012': 'DZ', '024': 'AO', '032': 'AR',
  '036': 'AU', '040': 'AT', '050': 'BD', '056': 'BE', '068': 'BO',
  '076': 'BR', '100': 'BG', '116': 'KH', '120': 'CM', '124': 'CA',
  '152': 'CL', '156': 'CN', '170': 'CO', '188': 'CR', '192': 'CU',
  '196': 'CY', '203': 'CZ', '208': 'DK', '218': 'EC', '818': 'EG',
  '231': 'ET', '246': 'FI', '250': 'FR', '276': 'DE', '288': 'GH',
  '300': 'GR', '320': 'GT', '348': 'HU', '356': 'IN', '360': 'ID',
  '364': 'IR', '368': 'IQ', '376': 'IL', '380': 'IT', '388': 'JM',
  '392': 'JP', '398': 'KZ', '404': 'KE', '410': 'KR', '484': 'MX',
  '458': 'MY', '504': 'MA', '508': 'MZ', '528': 'NL', '554': 'NZ',
  '566': 'NG', '578': 'NO', '586': 'PK', '598': 'PG', '604': 'PE',
  '608': 'PH', '616': 'PL', '620': 'PT', '630': 'PR', '642': 'RO',
  '643': 'RU', '682': 'SA', '705': 'SI', '710': 'ZA', '703': 'SK',
  '724': 'ES', '729': 'SD', '752': 'SE', '756': 'CH', '764': 'TH',
  '792': 'TR', '804': 'UA', '826': 'GB', '834': 'TZ', '840': 'US',
  '858': 'UY', '862': 'VE', '704': 'VN',
};

export function numericToAlpha2(numericId: string | number): string | undefined {
  const padded = String(numericId).padStart(3, '0');
  return ISO_NUMERIC_TO_ALPHA2[padded];
}

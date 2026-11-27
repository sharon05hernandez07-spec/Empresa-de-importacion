// País de origen -> código ISO para armar la URL de la bandera (flagcdn).
export const COUNTRY_CODES = {
  Brasil: 'br',
  China: 'cn',
  Italia: 'it',
  Japón: 'jp',
  Alemania: 'de',
  'Estados Unidos': 'us',
  México: 'mx',
} as const;

export type OriginCountry = keyof typeof COUNTRY_CODES;

export const ORIGIN_COUNTRIES = Object.keys(COUNTRY_CODES) as [OriginCountry, ...OriginCountry[]];

export function flagUrlFor(country: OriginCountry): string {
  return `https://flagcdn.com/w80/${COUNTRY_CODES[country]}.png`;
}

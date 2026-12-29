/**
 * Structural, language-independent content for Prairies Fodder Trading.
 * Translatable copy lives in `messages/{en,ar}.json`.
 */

export const company = {
  legalName: 'PRAIRIES FODDER TRADING - L.L.C - S.P.C',
  legalNameAr: 'بري ريز لتجارة الأعلاف - ذ.م.م - ش.ش.و',
  brandAr: 'سهول',
  domain: 'prairiesfodder.ae',
  email: 'info@prairiesfodder.ae',
  directEmail: 'mansouralkouwatli@prairiesfodder.ae',
  city: 'Abu Dhabi',
} as const;

export const capabilities = [
  { id: 'house' },
  { id: 'bales' },
  { id: 'containers' },
  { id: 'gcc' },
] as const;

export type SectorId =
  | 'qualityFodder'
  | 'horses'
  | 'livestock'
  | 'camels'
  | 'poultry';

export interface Sector {
  id: SectorId;
  image: string;
  imageAlt: string;
}

export const sectors: Sector[] = [
  {
    id: 'qualityFodder',
    image: '/images/hay-bales.jpg',
    imageAlt: 'Golden round hay bales in a harvested field',
  },
  {
    id: 'horses',
    image: '/images/horses.jpg',
    imageAlt: 'Chestnut horse in warm evening light',
  },
  {
    id: 'livestock',
    image: '/images/livestock.jpg',
    imageAlt: 'Cattle standing in a green pasture',
  },
  {
    id: 'camels',
    image: '/images/camels.jpg',
    imageAlt: 'Camels on Gulf sand dunes',
  },
  {
    id: 'poultry',
    image: '/images/poultry.jpg',
    imageAlt: 'Brown hen in a farmyard flock',
  },
];

export type ProductId =
  | 'alfalfa'
  | 'rhodes'
  | 'timothy'
  | 'oatBarley'
  | 'strawBran'
  | 'compound';

export interface Product {
  id: ProductId;
  name: string;
  arabicName: string;
  image: string;
  imageAlt: string;
}

export const products: Product[] = [
  {
    id: 'alfalfa',
    name: 'Alfalfa / Lucerne',
    arabicName: 'برسيم / فصة',
    image: '/images/alfalfa.jpg',
    imageAlt: 'Green alfalfa growing beside a golden grain field',
  },
  {
    id: 'rhodes',
    name: 'Rhodes Grass',
    arabicName: 'حشيش رودس',
    image: '/images/hay-shed.jpg',
    imageAlt: 'Round hay bales stored under a farm shed',
  },
  {
    id: 'timothy',
    name: 'Timothy Hay',
    arabicName: 'دريس تيموثي',
    image: '/images/stacked-bales.jpg',
    imageAlt: 'Stacked green and golden hay bales',
  },
  {
    id: 'oatBarley',
    name: 'Oat & Barley',
    arabicName: 'شوفان وشعير',
    image: '/images/wheat.jpg',
    imageAlt: 'Ripe wheat heads in a grain field',
  },
  {
    id: 'strawBran',
    name: 'Wheat Straw & Bran',
    arabicName: 'تبن ونخالة',
    image: '/images/straw.jpg',
    imageAlt: 'Close view of dry straw bales',
  },
  {
    id: 'compound',
    name: 'Compound Feed',
    arabicName: 'أعلاف مركبة',
    image: '/images/grain.jpg',
    imageAlt: 'Golden grain kernels used in feed',
  },
];

export const supplySteps = [
  { id: 'enquire', no: '01' },
  { id: 'specify', no: '02' },
  { id: 'quote', no: '03' },
  { id: 'supply', no: '04' },
] as const;

export const supplyNotes = [
  { id: 'bales' },
  { id: 'import' },
  { id: 'distribution' },
] as const;

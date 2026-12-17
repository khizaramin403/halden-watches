export const img = (id, w = 1400) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`
export const PH = {
  hand: '1524592094714-0f0654e20314',
  dark: '1612817159949-195b6eb9e31a',
  sunset: '1533139502658-0198f920d8e8',
  blue: '1619134778706-7015533a6150',
  rock: '1495856458515-0637185db551',
  minimal: '1434056886845-dac89ffe9b56',
  flatlay: '1557531365-e8b22d93dbd0',
  hourglass: '1501139083538-0139583c060f',
}

export const CASES = [
  { id: 'steel', name: 'Steel', color: '#d6d8db', price: 0 },
  { id: 'gold', name: '18k Gold', color: '#d2b277', price: 4200 },
  { id: 'black', name: 'Black DLC', color: '#2b2b2e', price: 600 },
]
export const DIALS = [
  { id: 'onyx', name: 'Onyx', color: '#141416', ink: '#e9e4d8' },
  { id: 'ivory', name: 'Ivory', color: '#efe8d8', ink: '#1a1814' },
  { id: 'navy', name: 'Navy', color: '#16233d', ink: '#e9e4d8' },
  { id: 'forest', name: 'Forest', color: '#1d3328', ink: '#e9e4d8' },
  { id: 'salmon', name: 'Salmon', color: '#d9a58b', ink: '#1a1814' },
]
export const STRAPS = [
  { id: 'cognac', name: 'Cognac leather', color: '#8a4f2a', type: 'leather', price: 0 },
  { id: 'black', name: 'Black leather', color: '#1b1a19', type: 'leather', price: 0 },
  { id: 'bracelet', name: 'Steel bracelet', color: '#cfd2d6', type: 'bracelet', price: 650 },
  { id: 'rubber', name: 'Navy rubber', color: '#1e2a44', type: 'rubber', price: 120 },
]
export const HANDS = [
  { id: 'gold', name: 'Gold', color: '#d2b277' },
  { id: 'silver', name: 'Silver', color: '#e8e9eb' },
  { id: 'blued', name: 'Blued', color: '#3a5fb0' },
]
export const SIZES = [38, 40, 42]

export const LINES = [
  { id: 'meridian', name: 'Meridian', tag: 'Dress', desc: 'Thin, quiet, forever.' },
  { id: 'tide', name: 'Tide', tag: 'Diver', desc: '300m. Built for salt.' },
  { id: 'atlas', name: 'Atlas', tag: 'GMT', desc: 'Two time zones, one glance.' },
  { id: 'lune', name: 'Lune', tag: 'Moonphase', desc: 'The sky, on your wrist.' },
]

export const watches = [
  { id: 'meridian-onyx', line: 'meridian', name: 'Meridian Onyx', price: 3400, case: 'steel', dial: 'onyx', strap: 'black', hands: 'silver', size: 38, bezel: false, ref: 'HM-38.01', isNew: false },
  { id: 'meridian-ivory', line: 'meridian', name: 'Meridian Ivory', price: 7600, case: 'gold', dial: 'ivory', strap: 'cognac', hands: 'gold', size: 38, bezel: false, ref: 'HM-38.02', isNew: true },
  { id: 'meridian-salmon', line: 'meridian', name: 'Meridian Salmon', price: 3600, case: 'steel', dial: 'salmon', strap: 'cognac', hands: 'blued', size: 40, bezel: false, ref: 'HM-40.03', isNew: true },
  { id: 'tide-navy', line: 'tide', name: 'Tide Navy', price: 4200, case: 'steel', dial: 'navy', strap: 'bracelet', hands: 'silver', size: 42, bezel: true, ref: 'HT-42.01', isNew: false },
  { id: 'tide-shadow', line: 'tide', name: 'Tide Shadow', price: 4800, case: 'black', dial: 'onyx', strap: 'rubber', hands: 'gold', size: 42, bezel: true, ref: 'HT-42.02', isNew: true },
  { id: 'atlas-forest', line: 'atlas', name: 'Atlas Forest', price: 4500, case: 'steel', dial: 'forest', strap: 'cognac', hands: 'gold', size: 40, bezel: true, ref: 'HA-40.01', isNew: false },
  { id: 'atlas-ivory', line: 'atlas', name: 'Atlas Ivory', price: 4300, case: 'steel', dial: 'ivory', strap: 'bracelet', hands: 'blued', size: 40, bezel: true, ref: 'HA-40.02', isNew: false },
  { id: 'lune-navy', line: 'lune', name: 'Lune Navy', price: 8900, case: 'gold', dial: 'navy', strap: 'black', hands: 'gold', size: 40, bezel: false, ref: 'HL-40.01', isNew: false },
]

export const specs = (w) => [
  ['Reference', w.ref],
  ['Case', `${byId(CASES, w.case).name}, ${w.size}mm`],
  ['Movement', w.line === 'atlas' ? 'H-02 GMT automatic' : w.line === 'lune' ? 'H-04 moonphase automatic' : 'H-01 automatic'],
  ['Power reserve', w.line === 'meridian' ? '70 hours' : '80 hours'],
  ['Water resistance', w.line === 'tide' ? '300m' : '50m'],
  ['Crystal', 'Sapphire, anti-reflective'],
]

export const byId = (arr, id) => arr.find((x) => x.id === id) || arr[0]

export const boutiques = [
  { city: 'Geneva', address: 'Rue du Rhône 42', hours: 'Mon–Sat · 10–19', img: PH.dark },
  { city: 'London', address: '18 Burlington Arcade', hours: 'Mon–Sat · 10–18', img: PH.flatlay },
  { city: 'Tokyo', address: 'Ginza 5-7-2', hours: 'Daily · 11–20', img: PH.minimal },
]

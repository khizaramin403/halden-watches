export const img = (id, w = 1400) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`
export const PH = {
  hand: '1524592094714-0f0654e20314',
  dark: '1610435883879-06a09cc1e45b',
  sunset: '1533139502658-0198f920d8e8',
  blue: '1508962914676-134849a727f0',
  rock: '1495856458515-0637185db551',
  minimal: '1715702485014-3860cdd32697',
  movement: '1633451238042-85d93d267866',
  skeleton: '1605143185650-77944b152643',
  gears: '1609097828576-3b620e86039e',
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
  { id: 'meridian-ivory', line: 'meridian', name: 'Meridian Ivory', price: 7600, img: '1579171931975-97962e46be2d', case: 'gold', dial: 'ivory', strap: 'cognac', hands: 'gold', size: 38, bezel: false, ref: 'HM-38.02', isNew: true },
  { id: 'meridian-pearl', line: 'meridian', name: 'Meridian Pearl', price: 3900, img: '1524592094714-0f0654e20314', case: 'gold', dial: 'ivory', strap: 'black', hands: 'gold', size: 38, bezel: false, ref: 'HM-38.04', isNew: false },
  { id: 'meridian-sand', line: 'meridian', name: 'Meridian Sand', price: 3600, img: '1590995505834-e5380bba1865', case: 'steel', dial: 'ivory', strap: 'cognac', hands: 'silver', size: 40, bezel: false, ref: 'HM-40.03', isNew: true },
  { id: 'meridian-snow', line: 'meridian', name: 'Meridian Snow', price: 3400, img: '1580226223521-5412ec88237a', case: 'gold', dial: 'ivory', strap: 'cognac', hands: 'gold', size: 38, bezel: false, ref: 'HM-38.06', isNew: false },
  { id: 'tide-shadow', line: 'tide', name: 'Tide Shadow', price: 4800, img: '1610435883879-06a09cc1e45b', case: 'black', dial: 'onyx', strap: 'rubber', hands: 'silver', size: 42, bezel: true, ref: 'HT-42.02', isNew: true },
  { id: 'tide-silver', line: 'tide', name: 'Tide Silver', price: 4200, img: '1580837428500-74aa7eefc672', case: 'steel', dial: 'ivory', strap: 'bracelet', hands: 'silver', size: 40, bezel: true, ref: 'HT-40.01', isNew: false },
  { id: 'atlas-slate', line: 'atlas', name: 'Atlas Slate', price: 4500, img: '1715702485014-3860cdd32697', case: 'steel', dial: 'onyx', strap: 'rubber', hands: 'silver', size: 40, bezel: true, ref: 'HA-40.01', isNew: false },
  { id: 'lune-navy', line: 'lune', name: 'Lune Navy', price: 8900, img: '1518131672697-613becd4fab5', case: 'steel', dial: 'navy', strap: 'cognac', hands: 'gold', size: 40, bezel: false, ref: 'HL-40.01', isNew: false },
]
export const srcSet = (id) => [480, 800, 1200, 1600].map((w) => `${img(id, w)} ${w}w`).join(', ')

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

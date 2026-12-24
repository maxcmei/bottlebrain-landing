// A made-up shop: six wines and 1,240 customers with two years of purchases. Every count on the pages is worked out from this.
export const WINES = {
  juniper: {
    name: 'Juniper Hill',
    type: 'Cabernet Sauvignon',
    year: 2022,
    price: 34,
    taste: 'cab',
    tint: '#e9e6df',
    ink: '#1f2421',
    short: 'Blackcurrant and cedar, with a firm, dry finish.',
    long: 'Blackcurrant and cedar with a firm, dry finish. Built for lamb, a burger off the grill, or an hour open on the counter before anyone gets there.',
  },
  olmo: {
    name: 'Olmo',
    type: 'Rosso',
    year: 2019,
    price: 28,
    taste: 'neb',
    tint: '#f4d9d3',
    ink: '#8c1a14',
    short: 'Sour cherry, rose and a little tar.',
    long: 'Sour cherry, rose and a little tar. It smells delicate and drinks like it means it. Mushrooms, short ribs, or the end of a cold day.',
  },
  briar: {
    name: 'Briar',
    type: 'Pinot Noir',
    year: 2023,
    price: 31,
    taste: 'pinot',
    tint: '#ecdfe1',
    ink: '#5b1a2c',
    short: 'Red cherry and damp leaves, light on its feet.',
    long: 'Red cherry and damp leaves, light on its feet. Give it fifteen minutes in the fridge and put it next to roast chicken or salmon.',
  },
  rio: {
    name: 'Río',
    type: 'Tempranillo',
    year: 2021,
    price: 19,
    taste: 'rioja',
    tint: '#eee4cc',
    ink: '#2a2114',
    short: 'Plum, leather and warm spice.',
    long: 'Plum, leather and warm spice. The Tuesday bottle that tastes like you planned dinner. Good with anything that spent time over fire.',
  },
  bay: {
    name: 'Bay',
    type: 'Chardonnay',
    year: 2023,
    price: 22,
    taste: 'chard',
    tint: '#e6e9d2',
    ink: '#1d3b53',
    short: 'Lemon curd and sea air, no butter.',
    long: 'Lemon curd and sea air, no butter. Bright enough for oysters, with enough weight for a roast chicken.',
  },
  fawn: {
    name: 'Fawn',
    type: 'Rosé',
    year: 2024,
    price: 18,
    taste: 'rose',
    tint: '#f8ddd3',
    ink: '#8a3a28',
    short: 'White peach and salt, bone dry.',
    long: 'White peach and salt, bone dry. Made for shrimp, tomatoes and sitting outside longer than you meant to.',
  },
}
// Six more bottles.
Object.assign(WINES, {
  halo: {
    name: 'Halo',
    type: 'Brut',
    year: 'NV',
    price: 46,
    taste: 'bubbles',
    tint: '#ece5d2',
    ink: '#4a3a16',
    short: 'Green apple, toast and very fine bubbles.',
    long: 'Green apple, toast and very fine bubbles. Dry enough for oysters, happy with fried chicken, and a good excuse to open something on a weeknight.',
  },
  vale: {
    name: 'Vale',
    type: 'Riesling',
    year: 2023,
    price: 24,
    taste: null,
    tint: '#d3e1dd',
    ink: '#17504f',
    short: 'Lime, wet stone and a little sweetness.',
    long: 'Lime, wet stone and just enough sweetness to calm down a spicy dinner. Thai takeout, pork chops, or a sharp cheddar.',
  },
  ember: {
    name: 'Ember',
    type: 'Syrah',
    year: 2020,
    price: 29,
    taste: null,
    tint: '#f6d4c4',
    ink: '#8f2f0c',
    short: 'Black pepper, smoke and dark plum.',
    long: 'Black pepper, smoke and dark plum. Put it next to anything with char on it and it makes more sense by the second glass.',
  },
  marl: {
    name: 'Marl',
    type: 'Orange wine',
    year: 2022,
    price: 27,
    taste: null,
    tint: '#f3dfc6',
    ink: '#7a3a1c',
    short: 'Apricot skin, black tea and a dry grip.',
    long: 'Apricot skin, black tea and a dry grip like a light red. Serve it cool, not cold, with curry, squash or a cheese board.',
  },
  ferro: {
    name: 'Ferro',
    type: 'Barolo',
    year: 2018,
    price: 62,
    taste: 'neb',
    tint: '#ebe1d1',
    ink: '#6b1420',
    short: 'Dried rose, cherry and tar.',
    long: 'Dried rose, cherry and tar, with the kind of grip that wants a slow dinner. Open it an hour early, or keep it for a few years.',
  },
  kite: {
    name: 'Kite',
    type: 'Sauvignon Blanc',
    year: 2024,
    price: 20,
    taste: null,
    tint: '#dbe8ee',
    ink: '#1a48a0',
    short: 'Grapefruit, cut grass and a clean snap.',
    long: 'Grapefruit, cut grass and a clean snap at the end. Goat cheese, a green salad, or the first warm evening of the year.',
  },
})
export const ALL = [
  'juniper',
  'halo',
  'olmo',
  'vale',
  'ember',
  'bay',
  'ferro',
  'marl',
  'briar',
  'kite',
  'rio',
  'fawn',
]
export const ORDER = ['juniper', 'olmo', 'briar', 'rio', 'bay', 'fawn']
export const TASTES = {
  neb: { name: 'Nebbiolo', rgb: [0.46, 0.07, 0.12] },
  cab: { name: 'Cabernet', rgb: [0.24, 0.07, 0.23] },
  pinot: { name: 'Pinot Noir', rgb: [0.46, 0.08, 0.24] },
  rioja: { name: 'Tempranillo', rgb: [0.33, 0.06, 0.15] },
  chard: { name: 'Chardonnay', rgb: [0.6, 0.66, 0.28] },
  rose: { name: 'Rosé', rgb: [0.8, 0.42, 0.44] },
  bubbles: { name: 'Champagne', rgb: [0.74, 0.7, 0.38] },
}
const FIRST =
  'Ellen Marcus Priya Theo Dana Sam Lou Grant Mina Hugo Rosa Eli Nora Peter June Amir Clara Ben Ines Walt Maya Owen Tess Felix Ruth Jonah Vera Kofi Anna Leo Gwen Omar Lena Miles Cora Dev Iris Paul Jade Simon Alma Reed Bea Carlos Fran Noel Willa Ravi Greta Hank Lila Dean Zoe'.split(
    ' ',
  )
const LAST = 'ABCDEFGHJKLMNOPRSTVW'
let seed = 20261223
const rnd = () => ((seed = (seed * 48271) % 2147483647) - 1) / 2147483646
const pick = (pairs) => {
  let r = rnd() * pairs.reduce((a, p) => a + p[1], 0)
  for (const [k, w] of pairs) if ((r -= w) <= 0) return k
  return pairs[0][0]
}
const PRICE = { neb: 38, cab: 36, pinot: 33, rioja: 21, chard: 24, rose: 18, bubbles: 48 }
export const PEOPLE = Array.from({ length: 1240 }, (_, id) => {
  const main = pick([
    ['cab', 21],
    ['pinot', 19],
    ['chard', 17],
    ['rose', 13],
    ['neb', 11],
    ['rioja', 11],
    ['bubbles', 8],
  ])
  const side = pick(Object.keys(TASTES).map((k) => [k, k === main ? 0 : 1])),
    gap = 16 + rnd() ** 2 * 120,
    quiet = rnd() < 0.27 ? 90 + rnd() * 210 : rnd() * Math.min(84, gap * 1.2),
    buys = []
  let d = quiet,
    spend = 0
  while (d < 730 && buys.length < 60) {
    const k = rnd() < 0.86 ? main : rnd() < 0.7 ? side : pick(Object.keys(TASTES).map((t) => [t, 1])),
      n = rnd() < 0.03 ? 6 : 1 + Math.floor(rnd() * 3)
    buys.push([Math.round(d), k, n])
    spend += n * PRICE[k] * (0.8 + rnd() * 0.5)
    d += gap * (0.5 + rnd())
  }
  const by = {}
  for (const [, k, n] of buys) by[k] = (by[k] || 0) + n
  return {
    id,
    name: `${FIRST[Math.floor(rnd() * FIRST.length)]} ${LAST[Math.floor(rnd() * LAST.length)]}.`,
    main,
    buys,
    by,
    last: Math.round(quiet),
    spend: Math.round(spend),
    events: rnd() < 0.24 ? 1 + Math.floor(rnd() * 5) : 0,
    cases: buys.filter((b) => b[2] >= 6).length,
  }
})
// The same kinds of conditions the real group builder has.
export const RULES = {
  bought: {
    label: 'Has bought 3 or more bottles of',
    options: Object.entries(TASTES)
      .filter(([k]) => k !== 'bubbles')
      .map(([k, t]) => [k, t.name]),
    test: (p, v) => (p.by[v] || 0) >= 3,
  },
  quiet: {
    label: 'No purchase in the last',
    options: [
      ['60', '60 days'],
      ['90', '90 days'],
      ['180', '180 days'],
    ],
    test: (p, v) => p.last > +v,
  },
  recent: {
    label: 'Purchased in the last',
    options: [
      ['30', '30 days'],
      ['60', '60 days'],
      ['90', '90 days'],
    ],
    test: (p, v) => p.last <= +v,
  },
  spend: {
    label: 'Has spent at least',
    options: [
      ['500', '$500'],
      ['1000', '$1,000'],
      ['2000', '$2,000'],
    ],
    test: (p, v) => p.spend >= +v,
  },
  events: {
    label: 'Came to at least',
    options: [
      ['1', '1 tasting'],
      ['2', '2 tastings'],
      ['3', '3 tastings'],
    ],
    test: (p, v) => p.events >= +v,
  },
}
export const match = (rules) => PEOPLE.filter((p) => rules.every((r) => RULES[r.kind].test(p, r.value)))
const S = (family, name, rule, test) => ({ family, name, rule, count: PEOPLE.filter(test).length })
const top = [...PEOPLE].sort((a, b) => b.spend - a.spend)[248].spend
export const SEGMENTS = [
  S(
    'Your groups',
    'Nebbiolo regulars gone quiet',
    'Bought 3+ bottles of Nebbiolo. No purchase in 90 days.',
    (p) => p.by.neb >= 3 && p.last > 90,
  ),
  S(
    'Your groups',
    'Case buyers who came to a tasting',
    'Bought 6+ bottles at once. Attended 1 or more events.',
    (p) => p.cases && p.events,
  ),
  S(
    'Activity',
    'Best customers',
    'Bought in the last 90 days. Lifetime spend in the top 20%.',
    (p) => p.last <= 90 && p.spend >= top,
  ),
  S('Activity', 'Gone quiet', 'Last purchase 3 to 12 months ago.', (p) => p.last > 90 && p.last <= 365),
  S('Behavior', 'Case buyers', 'Bought 6 or more bottles in a single sale.', (p) => p.cases),
  S('Behavior', 'Event goers', 'Attended 2 or more shop events.', (p) => p.events >= 2),
  S('Taste', 'Champagne', 'Bought 3+ bottles in the last two years.', (p) => p.by.bubbles >= 3),
  S('Taste', 'Pinot Noir', 'Bought 3+ bottles in the last two years.', (p) => p.by.pinot >= 3),
  S('Taste', 'Cabernet', 'Bought 3+ bottles in the last two years.', (p) => p.by.cab >= 3),
]
export const UNMET = [
  ['Barolo around $60', 9],
  ['White Rioja under $20', 7],
  ['Alcohol-free sparkling', 6],
  ['Half bottles of Champagne', 4],
  ['Something orange to try', 3],
]
export const buyers = (wine) =>
  PEOPLE.filter((p) => (p.by[WINES[wine].taste] || 0) >= 3).sort(
    (a, b) => (b.by[WINES[wine].taste] || 0) - (a.by[WINES[wine].taste] || 0),
  )

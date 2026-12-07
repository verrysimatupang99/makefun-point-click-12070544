export const ITEMS = {
  bentWire: {
    name: 'bent wire hook',
    shortName: 'wire hook',
    kind: 'tool',
    description: 'A laundry hanger straightened by impatient hands, with one end curled back into a hook.',
    hint: 'Long enough to reach something narrow and wet.',
  },
  key13: {
    name: 'brass key 13',
    shortName: 'key 13',
    kind: 'key',
    description: 'A warm brass key with the number 13 punched into its bow. It smells faintly of drain water.',
    hint: 'The numbered door upstairs is the obvious lock.',
  },
  ceramicFuse: {
    name: 'ceramic fuse',
    shortName: 'fuse',
    kind: 'electrical',
    description: 'A thumb-sized ceramic fuse rescued from Ibu Tien’s repair tin, its wire still bright.',
    hint: 'The empty cradle in the corridor fuse box is the same size.',
  },
  mirrorShard: {
    name: 'mirror shard',
    shortName: 'mirror',
    kind: 'evidence',
    description: 'A palm-sized flake of mirror, one edge wrapped in a strip of plaster cloth.',
    hint: 'It can catch a lamp and put that light somewhere the room refuses to look.',
  },
  cassetteTape: {
    name: 'cassette labelled FOR LARAS',
    shortName: 'cassette',
    kind: 'evidence',
    description: 'A black cassette with a paper label softened by damp. Aksa wrote FOR LARAS in careful block letters.',
    hint: 'A working cassette deck would make it more than a plastic rectangle.',
  },
  coconutOil: {
    name: 'coconut oil',
    shortName: 'oil',
    kind: 'household',
    description: 'Half a bottle of thick coconut oil, cloudy in the cool night air.',
    hint: 'Rust hates patience, but it hates oil more.',
  },
  bambooPole: {
    name: 'bamboo pole',
    shortName: 'bamboo',
    kind: 'tool',
    description: 'A light bamboo pole once used to push laundry beyond the roofline.',
    hint: 'Useful for coaxing down something too high and too delicate to throw stones at.',
  },
  cartCrank: {
    name: 'wedang cart crank',
    shortName: 'crank',
    kind: 'machine part',
    description: 'A detachable iron crank from the wedang cart’s canvas winch, cleaned bright at the handle.',
    hint: 'Another winch on the roof is missing exactly this shape of tooth.',
  },
  roofKey: {
    name: 'roof stair key',
    shortName: 'roof key',
    kind: 'key',
    description: 'A flat iron key with a square tooth and a smell of machine grease.',
    hint: 'It belongs to the narrow door at the end of the upstairs corridor.',
  },
  redLens: {
    name: 'red glass lens',
    shortName: 'red lens',
    kind: 'signal part',
    description: 'A curved piece of red glass, once the eye of a bicycle lamp.',
    hint: 'The signal lantern on the roof is blind without colored glass.',
  },
  clearLens: {
    name: 'clear lamp lens',
    shortName: 'clear lens',
    kind: 'signal part',
    description: 'A small clear lens ringed in tin, clouded by years of ginger steam.',
    hint: 'A signal is not only color; it is also the pause between colors.',
  },
  cottonThread: {
    name: 'red cotton thread',
    shortName: 'thread',
    kind: 'binding',
    description: 'A length of red cotton thread, waxy and strong, tangled around a jasmine stem.',
    hint: 'Enough to bind a cracked frame without hiding what the frame holds.',
  },
};

export const ITEM_ORDER = Object.keys(ITEMS);

export function itemDisplayName(itemId) {
  return ITEMS[itemId]?.shortName ?? itemId;
}

export function itemFullName(itemId) {
  return ITEMS[itemId]?.name ?? itemId;
}

export function itemDescription(itemId) {
  return ITEMS[itemId]?.description ?? 'An object with a story nobody has told yet.';
}

export function inventoryCount() {
  return ITEM_ORDER.length;
}

const iconStroke = 'stroke="#f5d38c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"';

export function itemIcon(itemId) {
  const body = {
    bentWire: `<path ${iconStroke} d="M18 39 C29 31, 41 24, 47 12 M18 39 c-4 5 4 9 8 4"/>`,
    key13: `<circle ${iconStroke} cx="22" cy="20" r="9"/><path ${iconStroke} d="M29 27 L49 47 M39 37 l7-5 M43 41 l7-5"/>`,
    ceramicFuse: `<rect x="18" y="22" width="29" height="20" rx="8" fill="#f3dfb9" stroke="#4a3320" stroke-width="3"/><path stroke="#b65c3d" stroke-width="4" d="M9 32h55"/><path stroke="#4a3320" stroke-width="2" d="M23 32c7-9 12 9 19 0"/>`,
    mirrorShard: `<path d="M18 12 L49 18 L42 53 L14 42 Z" fill="#a9d7d5" stroke="#f5d38c" stroke-width="3"/><path stroke="#ffffff" stroke-width="2" opacity=".8" d="M23 19 L39 45"/>`,
    cassetteTape: `<rect x="10" y="17" width="52" height="34" rx="4" fill="#202a2b" stroke="#f5d38c" stroke-width="3"/><circle cx="25" cy="34" r="7" fill="#d9d1ba"/><circle cx="47" cy="34" r="7" fill="#d9d1ba"/><path stroke="#d9d1ba" stroke-width="3" d="M25 34h22"/>`,
    coconutOil: `<path d="M25 12h14v10c7 4 9 11 8 24 0 8-6 12-15 12s-15-4-15-12c-1-13 1-20 8-24Z" fill="#d8c789" stroke="#f5d38c" stroke-width="3"/><path stroke="#7f5b2c" stroke-width="3" d="M22 43h21"/>`,
    bambooPole: `<path stroke="#b7d47a" stroke-width="7" stroke-linecap="round" d="M14 52 L54 12"/><path stroke="#5d7f42" stroke-width="2" d="M26 42l5 5M36 32l5 5M46 22l5 5"/>`,
    cartCrank: `<path ${iconStroke} d="M17 48 L34 31 L43 40 L52 18"/><circle cx="17" cy="48" r="6" fill="#f5d38c"/><circle cx="52" cy="18" r="5" fill="#f5d38c"/>`,
    roofKey: `<rect x="13" y="18" width="19" height="19" rx="4" fill="none" stroke="#f5d38c" stroke-width="4"/><path ${iconStroke} d="M31 29 L52 29 M44 29v10 M51 29v7"/>`,
    redLens: `<circle cx="36" cy="36" r="21" fill="#8f1f24" stroke="#f5d38c" stroke-width="4"/><path fill="#e06854" d="M27 24c6-5 16-3 19 4-8-3-14-1-19-4Z"/>`,
    clearLens: `<circle cx="36" cy="36" r="21" fill="#b9ded7" opacity=".82" stroke="#f5d38c" stroke-width="4"/><path stroke="#fff" stroke-width="3" opacity=".9" d="M25 23c8-5 16-3 22 5"/>`,
    cottonThread: `<path stroke="#d94d43" stroke-width="4" fill="none" d="M18 20c22-12 36 4 20 15-15 10-2 20 20 13"/><circle cx="18" cy="20" r="4" fill="#d94d43"/>`,
  }[itemId] ?? `<circle ${iconStroke} cx="36" cy="36" r="17"/>`;
  return `<svg viewBox="0 0 72 72" aria-hidden="true">${body}</svg>`;
}

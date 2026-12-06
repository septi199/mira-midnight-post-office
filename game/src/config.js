// The room, the palette and where everything stands: one place for every
// number the painters and the puzzle logic share, so a tweak here moves the
// whole scene together.
export const VIEW = { width: 1280, height: 800 };
export const FLOOR_Y = 560;
export const WALK_Y = 660;
export const WALK_SPEED = 260;

// Night palette: cold blue walls, warm lamp gold, Mira's red cloak.
export const PALETTE = {
  wallTop: '#1d2b4a',
  wallBottom: '#101a30',
  floorTop: '#4a3423',
  floorBottom: '#2c1e13',
  woodDark: '#5a3d24',
  wood: '#7a5230',
  woodLight: '#9c6f42',
  brass: '#d9a441',
  brassDark: '#9c7326',
  glass: '#cfe4ff',
  parchment: '#f2e3c0',
  ink: '#2b2118',
  dawnSky: '#ffb36b',
};

// Where Mira stops to reach each thing (x on the floor line).
export const STAND = { lantern: 800, tomas: 930, door: 665, window: 210, parcels: 260 };

// Hotspots: the three the puzzle turns on, plus two look-only corners.
export const HOTSPOTS = [
  { id: 'lantern', label: 'Brass Lantern', x: 762, y: 128, w: 96, h: 170 },
  { id: 'door', label: 'Oak Door', x: 556, y: 138, w: 212, h: 424 },
  { id: 'tomas', label: 'Old Tomas', x: 852, y: 356, w: 196, h: 206 },
  { id: 'window', label: 'Harbour Window', x: 88, y: 86, w: 248, h: 252 },
  { id: 'parcels', label: 'Morning Parcels', x: 52, y: 428, w: 380, h: 134 },
];

// The inventory strip at the bottom of the screen.
export const STRIP = { y: 724, height: 76, slot: 64, gap: 12, x: 24 };
export const ITEMS = {
  letter: { label: 'Sealed Letter' },
  matches: { label: 'Box of Matches' },
  key: { label: 'Brass Key' },
};

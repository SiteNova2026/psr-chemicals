// Atom/molecule patterns for the right side of CommonLayout.
// Coordinates live in a 265 x 150 box. c: 'd' = dark green, 'g' = gold.
export type Atom = { x: number; y: number; r: number; c: 'd' | 'g'; halo?: boolean };
// runner = the small gold atom that travels along these atom indices (loops back to the first)
// (start is no longer used – stems are built inner-first, right to left)
export type Pattern = { atoms: Atom[]; bonds: [number, number][]; runner: number[]; start?: [number, number]; alternate?: boolean };
export type PatternName = 'benzene' | 'naphthalene' | 'chain' | 'branch' | 'hexagon' | 'diagonal' | 'hexagonShort';

// map screenshot coordinates into the 265 x 150 box
const P = (x: number, y: number) => ({ x: +((x - 1539) * 0.905).toFixed(1), y: +((y - 154) * 0.905 + 6).toFixed(1) });

// map footer-screenshot coordinates into the 265 x 150 box
const Q = (x: number, y: number) => ({ x: x - 92 + 8, y: y - 56 + 14 });

// map home-screenshot coordinates into the 265 x 150 box (scaled down, centred)
const D = (x: number, y: number) => ({ x: +((x + 30) * 0.75 + 45).toFixed(1), y: +((y - 47) * 0.75 + 4).toFixed(1) });

export const patterns: Record<PatternName, Pattern> = {
  // two rings fused diagonally, soft colours on light page (Home)
  diagonal: {
    atoms: [
      { ...D(68, 47),   r: 5,   c: 'g' },               // 0  upper ring top
      { ...D(117, 75),  r: 4,   c: 'd' },               // 1  upper ring right
      { ...D(117, 130), r: 4,   c: 'd' },               // 2  shared
      { ...D(68, 158),  r: 5,   c: 'g', halo: true },   // 3  shared (ring around it)
      { ...D(21, 130),  r: 4,   c: 'd' },               // 4  upper ring lower-left
      { ...D(21, 75),   r: 4,   c: 'd' },               // 5  upper ring upper-left
      { ...D(165, 158), r: 4,   c: 'd' },               // 6  lower ring upper-right
      { ...D(165, 213), r: 4,   c: 'd' },               // 7  lower ring lower-right
      { ...D(117, 240), r: 5,   c: 'g' },               // 8  lower ring bottom
      { ...D(68, 213),  r: 4,   c: 'd' },               // 9  lower ring lower-left
      { ...D(174, 50),  r: 4.5, c: 'g' },               // 10 branch: gold, up-right
      { ...D(213, 236), r: 4,   c: 'g' },               // 11 branch: gold, down-right
      { ...D(-30, 152), r: 3.5, c: 'd' },               // 12 branch: left
    ],
    bonds: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[2,6],[6,7],[7,8],[8,9],[9,3],[1,10],[7,11],[4,12]],
    runner: [0,1,2,6,7,8,9,3,4,5],   // runs around the outside of both rings
  },


  // single ring, ring highlight at the bottom, 3 branches (Footer)
  hexagon: {
    atoms: [
      { ...Q(204, 56),  r: 5.5, c: 'g' },               // 0 top (plain)
      { ...Q(153, 85),  r: 4.5, c: 'd' },               // 1 upper-left
      { ...Q(255, 85),  r: 4.5, c: 'd' },               // 2 upper-right
      { ...Q(153, 143), r: 4.5, c: 'd' },               // 3 lower-left
      { ...Q(255, 143), r: 4.5, c: 'd' },               // 4 lower-right
      { ...Q(204, 172), r: 5.5, c: 'g', halo: true },   // 5 bottom (ring around it)
      { ...Q(92, 174),  r: 3.5, c: 'd' },               // 6 left branch
      { ...Q(313, 65),  r: 4,   c: 'g' },               // 7 upper-right branch
      { ...Q(340, 91),  r: 3.5, c: 'd' },               // 8 end of upper-right branch
      { ...Q(306, 179), r: 4,   c: 'g' },               // 9 lower-right branch
    ],
    bonds: [[0,1],[1,3],[3,5],[5,4],[4,2],[2,0],[6,3],[2,7],[7,8],[4,9]],
    runner: [0,1,3,5,4,2],
  },

    // same ring as 'hexagon' but the upper-right branch stops at the gold atom (hero photo)
  hexagonShort: {
    atoms: [
      { ...Q(204, 56),  r: 5.5, c: 'g' },               // 0 top
      { ...Q(153, 85),  r: 4.5, c: 'd' },               // 1 upper-left
      { ...Q(255, 85),  r: 4.5, c: 'd' },               // 2 upper-right
      { ...Q(153, 143), r: 4.5, c: 'd' },               // 3 lower-left
      { ...Q(255, 143), r: 4.5, c: 'd' },               // 4 lower-right
      { ...Q(204, 172), r: 5.5, c: 'g', halo: true },   // 5 bottom (ring around it)
      { ...Q(92, 174),  r: 3.5, c: 'd' },               // 6 left branch
      { ...Q(313, 65),  r: 4,   c: 'g' },               // 7 upper-right branch (end)
      { ...Q(306, 179), r: 4,   c: 'g' },               // 8 lower-right branch
    ],
    bonds: [[0,1],[1,3],[3,5],[5,4],[4,2],[2,0],[6,3],[2,7],[4,8]],
    runner: [0,1,3,5,4,2],
  },


  // single ring with side groups (Contact Us)
  benzene: {
    atoms: [
      { x: 121, y: 18, r: 5.5, c: 'g', halo: true }, { x: 72, y: 46, r: 4.5, c: 'd' }, { x: 170, y: 46, r: 4.5, c: 'd' },
      { x: 72, y: 103, r: 4.5, c: 'd' }, { x: 170, y: 103, r: 4.5, c: 'd' }, { x: 121, y: 130, r: 5.5, c: 'g' },
      { x: 26, y: 22, r: 4, c: 'g' }, { x: 12, y: 127, r: 4, c: 'd' },
      { x: 223, y: 27, r: 4.5, c: 'g' }, { x: 250, y: 53, r: 3.5, c: 'd' }, { x: 216, y: 138, r: 4.5, c: 'g' },
    ],
    bonds: [[0,1],[1,3],[3,5],[5,4],[4,2],[2,0],[6,1],[7,3],[2,8],[8,9],[4,10]],
    runner: [0,1,3,5,4,2],
    start: [1, 3],
  },

  // two fused rings (About Us)
  naphthalene: {
    atoms: [
      { ...P(1637, 154), r: 5.5, c: 'g', halo: true },  // 0  ring 1 top
      { ...P(1590, 181), r: 4.5, c: 'd' },              // 1
      { ...P(1590, 237), r: 4.5, c: 'd' },              // 2
      { ...P(1637, 265), r: 5.5, c: 'g' },              // 3  ring 1 bottom
      { ...P(1684, 237), r: 4.5, c: 'd' },              // 4  shared
      { ...P(1684, 181), r: 4.5, c: 'd' },              // 5  shared
      { ...P(1732, 154), r: 5.5, c: 'g', halo: true },  // 6  ring 2 top
      { ...P(1779, 181), r: 4.5, c: 'd' },              // 7
      { ...P(1779, 237), r: 4.5, c: 'd' },              // 8
      { ...P(1732, 264), r: 4.5, c: 'd' },              // 9  ring 2 bottom
      { ...P(1539, 262), r: 3.5, c: 'd' },              // 10 left branch
      { ...P(1832, 163), r: 4,   c: 'g' },              // 11 upper-right branch
      { ...P(1827, 273), r: 4,   c: 'g' },              // 12 lower-right branch
      { ...P(1732, 306), r: 3.5, c: 'd' },              // 13 bottom branch
    ],
    bonds: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[5,6],[6,7],[7,8],[8,9],[9,4],[2,10],[7,11],[8,12],[9,13]],
    runner: [1,0,5,6,7,8,9,4,3,2],   // small gold atom runs around the outside of both rings
    start: [1, 2],                   // the left stem is drawn first, the rest grows out from it
  },

  // zig-zag chain with branches
  chain: {
    atoms: [
      { x: 20, y: 100, r: 4.5, c: 'd' }, { x: 65, y: 60, r: 5.5, c: 'g', halo: true }, { x: 110, y: 100, r: 4.5, c: 'd' },
      { x: 155, y: 60, r: 5.5, c: 'g' }, { x: 200, y: 100, r: 4.5, c: 'd' }, { x: 245, y: 60, r: 4.5, c: 'd' },
      { x: 110, y: 142, r: 4, c: 'g' }, { x: 155, y: 18, r: 4, c: 'd' }, { x: 40, y: 18, r: 4, c: 'g' },
    ],
    bonds: [[0,1],[1,2],[2,3],[3,4],[4,5],[2,6],[3,7],[1,8]],
    runner: [0,1,2,3,4,5,4,3,2,1],
    start: [0, 1],
  },

  // central atom with radiating branches
  branch: {
    atoms: [
      { x: 132, y: 75, r: 6, c: 'g', halo: true }, { x: 80, y: 40, r: 4.5, c: 'd' }, { x: 180, y: 40, r: 4.5, c: 'd' },
      { x: 70, y: 110, r: 4.5, c: 'd' }, { x: 195, y: 105, r: 4.5, c: 'd' }, { x: 132, y: 22, r: 5, c: 'g' },
      { x: 30, y: 28, r: 4, c: 'g' }, { x: 235, y: 22, r: 4, c: 'g' }, { x: 245, y: 130, r: 4, c: 'g' }, { x: 25, y: 130, r: 3.5, c: 'd' },
    ],
    bonds: [[0,1],[0,2],[0,3],[0,4],[0,5],[1,6],[2,7],[4,8],[3,9]],
    runner: [0,1,6,1,0,2,7,2,0,4,8,4,0,3,9,3,0,5],
    start: [0, 1],
  },
};
// Atom/molecule patterns for the right side of CommonLayout.
// Coordinates live in a 265 x 150 box. c: 'd' = dark green, 'g' = gold.
export type Atom = { x: number; y: number; r: number; c: 'd' | 'g'; halo?: boolean };
// runner = the small gold atom that travels along these atom indices (loops back to the first)
export type Pattern = { atoms: Atom[]; bonds: [number, number][]; runner: number[] };
export type PatternName = 'benzene' | 'naphthalene' | 'chain' | 'branch';

const hex = (cx: number, cy: number, R: number) =>
    [0, 1, 2, 3, 4, 5].map((k) => {
        const a = ((30 + 60 * k) * Math.PI) / 180;
        return { x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) };
    });

const R = 34;
const A = hex(88, 75, R);
const B = hex(88 + R * Math.sqrt(3), 75, R);

export const patterns: Record<PatternName, Pattern> = {
    // single ring with side groups (Contact Us)
    benzene: {
        atoms: [
            { x: 121, y: 18, r: 5.5, c: 'g', halo: true }, { x: 72, y: 46, r: 4.5, c: 'd' }, { x: 170, y: 46, r: 4.5, c: 'd' },
            { x: 72, y: 103, r: 4.5, c: 'd' }, { x: 170, y: 103, r: 4.5, c: 'd' }, { x: 121, y: 130, r: 5.5, c: 'g' },
            { x: 26, y: 22, r: 4, c: 'g' }, { x: 12, y: 127, r: 4, c: 'd' },
            { x: 223, y: 27, r: 4.5, c: 'g' }, { x: 250, y: 53, r: 3.5, c: 'd' }, { x: 216, y: 138, r: 4.5, c: 'g' },
        ],
        bonds: [[0, 1], [1, 3], [3, 5], [5, 4], [4, 2], [2, 0], [6, 1], [7, 3], [2, 8], [8, 9], [4, 10]],
        runner: [0, 1, 3, 5, 4, 2],
    },

    // two fused rings
    naphthalene: {
        atoms: [
            { ...A[0], r: 4.5, c: 'd' }, { ...A[1], r: 5.5, c: 'g' }, { ...A[2], r: 4.5, c: 'd' },
            { ...A[3], r: 4.5, c: 'd' }, { ...A[4], r: 4.5, c: 'd' }, { ...A[5], r: 4.5, c: 'd' },
            { ...B[0], r: 4.5, c: 'd' }, { ...B[1], r: 4.5, c: 'd' }, { ...B[4], r: 5.5, c: 'g', halo: true }, { ...B[5], r: 4.5, c: 'd' },
            { x: 30, y: 40, r: 4, c: 'g' }, { x: 228, y: 118, r: 4.5, c: 'd' }, { x: 218, y: 28, r: 4.5, c: 'g' }, { x: 28, y: 120, r: 3.5, c: 'd' },
        ],
        bonds: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [6, 7], [7, 0], [5, 8], [8, 9], [9, 6], [3, 10], [6, 11], [9, 12], [2, 13]],
        runner: [3, 4, 5, 8, 9, 6, 7, 0, 1, 2],
    },

    // zig-zag chain with branches
    chain: {
        atoms: [
            { x: 20, y: 100, r: 4.5, c: 'd' }, { x: 65, y: 60, r: 5.5, c: 'g', halo: true }, { x: 110, y: 100, r: 4.5, c: 'd' },
            { x: 155, y: 60, r: 5.5, c: 'g' }, { x: 200, y: 100, r: 4.5, c: 'd' }, { x: 245, y: 60, r: 4.5, c: 'd' },
            { x: 110, y: 142, r: 4, c: 'g' }, { x: 155, y: 18, r: 4, c: 'd' }, { x: 40, y: 18, r: 4, c: 'g' },
        ],
        bonds: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [2, 6], [3, 7], [1, 8]],
        runner: [0, 1, 2, 3, 4, 5, 4, 3, 2, 1],
    },

    // central atom with radiating branches
    branch: {
        atoms: [
            { x: 132, y: 75, r: 6, c: 'g', halo: true }, { x: 80, y: 40, r: 4.5, c: 'd' }, { x: 180, y: 40, r: 4.5, c: 'd' },
            { x: 70, y: 110, r: 4.5, c: 'd' }, { x: 195, y: 105, r: 4.5, c: 'd' }, { x: 132, y: 22, r: 5, c: 'g' },
            { x: 30, y: 28, r: 4, c: 'g' }, { x: 235, y: 22, r: 4, c: 'g' }, { x: 245, y: 130, r: 4, c: 'g' }, { x: 25, y: 130, r: 3.5, c: 'd' },
        ],
        bonds: [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 6], [2, 7], [4, 8], [3, 9]],
        runner: [0, 1, 6, 1, 0, 2, 7, 2, 0, 4, 8, 4, 0, 3, 9, 3, 0, 5],
    },
};
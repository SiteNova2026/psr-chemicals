'use client';

import { useEffect, useMemo, useRef } from 'react';
import { patterns, type PatternName } from '../../../public/js/atomPatterns';

export type { PatternName } from '../../../public/js/atomPatterns';

const GREEN = '#0f3d36';
const GOLD = '#b07d2b';
const BOND = '#b9c3bf';

const SPEED = 28;        // how fast the small atom runs (units/second). Lower = slower.
const BUILD_DELAY = 150; // ms before the first stem starts
const BUILD_GAP = 90;    // ms between one stem starting and the next  (smaller = faster build)
const BUILD_DUR = 220;   // ms each stem takes to draw

/**
 * Self-contained: no CSS file needed.
 * The atom circles are always there (static). Every time the page opens only the
 * STEMS (bond lines) are drawn one by one: inner stems first, then the outer branches.
 * When all stems are drawn, the small gold atom fades in and runs forever.
 * The runner follows the page clock, so it never restarts from the beginning.
 */
export default function AtomPattern({ name }: { name: PatternName }) {
    const { atoms, bonds, runner } = patterns[name];

    // path of the running atom
    const route = useMemo(() => {
        const pts = [...runner, runner[0]].map((i) => atoms[i]);
        const segs: { a: { x: number; y: number }; b: { x: number; y: number }; len: number; start: number }[] = [];
        let total = 0;
        for (let i = 1; i < pts.length; i++) {
            const a = pts[i - 1], b = pts[i];
            const len = Math.hypot(b.x - a.x, b.y - a.y);
            segs.push({ a, b, len, start: total });
            total += len;
        }
        return { segs, total, first: pts[0] };
    }, [atoms, runner]);

    // build order: INNER stems first (the rings), then OUTER stems (the branches) – each group right -> left
    const build = useMemo(() => {
        const degree = atoms.map(() => 0);
        bonds.forEach(([p, q]) => { degree[p]++; degree[q]++; });
        const edges = bonds.map(([p, q]) => {
            const [from, to] = atoms[p].x >= atoms[q].x ? [p, q] : [q, p];   // each stem is drawn right -> left
            const outer = degree[p] === 1 || degree[q] === 1 ? 1 : 0;       // ends in a single atom = outer branch
            return { from, to, outer, mid: (atoms[p].x + atoms[q].x) / 2, my: (atoms[p].y + atoms[q].y) / 2 };
        });
        edges.sort((e1, e2) => e1.outer - e2.outer || e2.mid - e1.mid || e1.my - e2.my);
        const timed = edges.map((e, i) => ({ from: e.from, to: e.to, t: BUILD_DELAY + i * BUILD_GAP }));
        const done = BUILD_DELAY + (timed.length - 1) * BUILD_GAP + BUILD_DUR;
        return { timed, done };
    }, [atoms, bonds]);

    const runnerRef = useRef<SVGGElement>(null);
    const glowRef = useRef<SVGCircleElement>(null);
    const lineRefs = useRef<(SVGLineElement | null)[]>([]);
    const haloRefs = useRef<(SVGCircleElement | null)[]>([]);

    useEffect(() => {
        let raf = 0;
        const t0 = performance.now();
        const clamp = (v: number) => Math.min(1, Math.max(0, v));
        const ease = (v: number) => 1 - Math.pow(1 - v, 3);

        const tick = (now: number) => {
            const el = now - t0;

            // 1) stems draw one by one
            build.timed.forEach((e, i) => {
                const line = lineRefs.current[i];
                if (!line) return;
                const p = ease(clamp((el - e.t) / BUILD_DUR));
                const a = atoms[e.from], b = atoms[e.to];
                line.setAttribute('x2', (a.x + (b.x - a.x) * p).toFixed(2));
                line.setAttribute('y2', (a.y + (b.y - a.y) * p).toFixed(2));
            });

            // 2) all stems drawn -> small gold atom fades in and runs forever
            const dist = ((now / 1000) * SPEED) % route.total;
            const seg = route.segs.find((s) => dist >= s.start && dist < s.start + s.len) ?? route.segs[0];
            const k = (dist - seg.start) / seg.len;
            runnerRef.current?.setAttribute(
                'transform',
                `translate(${(seg.a.x + (seg.b.x - seg.a.x) * k).toFixed(2)} ${(seg.a.y + (seg.b.y - seg.a.y) * k).toFixed(2)})`
            );
            runnerRef.current?.setAttribute('opacity', ease(clamp((el - build.done) / 600)).toFixed(3));
            glowRef.current?.setAttribute('opacity', (0.12 + 0.14 * (Math.sin(now / 450) + 1) / 2).toFixed(3));

            // breathing ring around highlighted atoms
            const p = (Math.sin((now / 3200) * 2 * Math.PI) + 1) / 2;
            haloRefs.current.forEach((h) => {
                if (!h) return;
                h.setAttribute('transform', `scale(${(1 + 0.16 * p).toFixed(3)})`);
                h.setAttribute('opacity', (1 - 0.45 * p).toFixed(3));
            });

            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [route, build, atoms]);

    return (
        <svg viewBox="-5 -5 275 160" width="100%" style={{ display: 'block', height: 'auto', overflow: 'visible' }} aria-hidden="true">
            {/* stems – start with zero length and grow one by one */}
            <g stroke={BOND} strokeWidth="1.5" strokeLinecap="round">
                {build.timed.map((e, i) => (
                    <line
                        key={i}
                        ref={(el) => { lineRefs.current[i] = el; }}
                        x1={atoms[e.from].x} y1={atoms[e.from].y}
                        x2={atoms[e.from].x} y2={atoms[e.from].y}
                    />
                ))}
            </g>

            {atoms.map((a, i) => (
                <g key={i} transform={`translate(${a.x} ${a.y})`}>
                    {a.halo && (
                        <circle
                            ref={(el) => { haloRefs.current[i] = el; }}
                            r={a.r + 5} fill="#fff8e8" fillOpacity=".6" stroke="#e6cf99" strokeWidth="1"
                        />
                    )}
                    <circle r={a.r} fill={a.c === 'g' ? GOLD : GREEN} />
                </g>
            ))}

            {/* the small gold atom that keeps running along the bonds */}
            <g ref={runnerRef} opacity="0" transform={`translate(${route.first.x} ${route.first.y})`}>
                <circle ref={glowRef} r="6.5" fill={GOLD} opacity=".18" />
                <circle r="2.8" fill={GOLD} />
            </g>
        </svg>
    );
}
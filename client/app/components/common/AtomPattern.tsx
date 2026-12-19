'use client';

import { useEffect, useMemo, useRef } from 'react';
import styles from '../../styles/layout/CommonLayout.module.scss';
import { patterns, type PatternName } from "../../../public/js/atomPatterns";

const GREEN = '#0f3d36';
const GOLD = '#b07d2b';
const BOND = '#b9c3bf';
const SPEED = 28; // how fast the small atom runs (units/second). Lower = slower.

/**
 * Self-contained: no CSS file needed.
 * The animation is driven by the page clock (performance.now), so it never
 * stops – and after you leave a page and come back, the atom is still running
 * from where it would have been (it never restarts from the beginning).
 */
export default function AtomPattern({ name }: { name: PatternName }) {
    const { atoms, bonds, runner } = patterns[name];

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

    const runnerRef = useRef<SVGGElement>(null);
    const haloRefs = useRef<(SVGCircleElement | null)[]>([]);

    useEffect(() => {
        let raf = 0;
        const tick = (now: number) => {
            // position of the running atom
            const dist = ((now / 1000) * SPEED) % route.total;
            const seg = route.segs.find((s) => dist >= s.start && dist < s.start + s.len) ?? route.segs[0];
            const k = (dist - seg.start) / seg.len;
            const x = seg.a.x + (seg.b.x - seg.a.x) * k;
            const y = seg.a.y + (seg.b.y - seg.a.y) * k;
            runnerRef.current?.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`);

            // breathing ring around the highlighted atom
            const p = (Math.sin((now / 3200) * 2 * Math.PI) + 1) / 2; // 0..1
            haloRefs.current.forEach((el) => {
                if (!el) return;
                el.setAttribute('transform', `scale(${(1 + 0.16 * p).toFixed(3)})`);
                el.setAttribute('opacity', (1 - 0.45 * p).toFixed(3));
            });

            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [route]);

    return (
        <svg viewBox="-5 -5 275 160" width="100%" style={{ display: 'block', height: 'auto', overflow: 'visible' }} aria-hidden="true">
            <g stroke={BOND} strokeWidth="1.5" strokeLinecap="round">
                {bonds.map(([a, b], i) => (
                    <line key={i} x1={atoms[a].x} y1={atoms[a].y} x2={atoms[b].x} y2={atoms[b].y} />
                ))}
            </g>

            {atoms.map((a, i) => (
                <g key={i} transform={`translate(${a.x} ${a.y})`}>
                    {a.halo && (
                        <circle
                            ref={(el) => { haloRefs.current[i] = el; }}
                            r={a.r + 5}
                            fill="#fff8e8"
                            fillOpacity=".6"
                            stroke="#e6cf99"
                            strokeWidth="1"
                        />
                    )}
                    <circle r={a.r} fill={a.c === 'g' ? GOLD : GREEN} />
                </g>
            ))}

            {/* the small gold atom that keeps running along the bonds */}
            <g ref={runnerRef} transform={`translate(${route.first.x} ${route.first.y})`}>
                <circle r="6.5" fill={GOLD} opacity=".18" />
                <circle r="2.8" fill={GOLD} />
            </g>
        </svg>
    );
}
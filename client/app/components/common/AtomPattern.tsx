'use client';

import { useEffect, useMemo, useRef } from 'react';
import { patterns, type PatternName } from '../../../public/js/atomPatterns';

export type { PatternName } from '../../../public/js/atomPatterns';

export type AtomColors = {
  atom?: string;      // the dark atoms
  accent?: string;    // the gold atoms
  bond?: string;      // the stems (lines)
  ring?: string;      // thin ring around highlighted atoms
  ringFill?: string;  // fill inside that ring
  runner?: string;    // the small running atom (default = accent)
};

// default = light page (Contact / About hero)
const DEFAULT_COLORS: Required<Omit<AtomColors, 'runner'>> = {
  atom: '#0f3d36',
  accent: '#b07d2b',
  bond: '#b9c3bf',
  ring: '#e6cf99',
  ringFill: 'rgba(255,248,232,.6)',
};

// ready-made colours for a DARK background (footer)
export const lightOnDark: AtomColors = {
  atom: '#ffffff',
  accent: '#d9a84f',
  bond: 'rgba(255,255,255,.85)',
  ring: 'rgba(217,168,79,.55)',
  ringFill: 'rgba(217,168,79,.12)',
};

// soft, faded colours for a LIGHT background (home page)
export const softOnLight: AtomColors = {
  atom: '#9fb3ab',
  accent: '#dcc79c',
  bond: '#a9b8b1',
  ring: '#e3d7bb',
  ringFill: 'rgba(255,248,232,.5)',
};

export type FloatOptions = { amplitude?: number; period?: number };

const SPEED = 28;        // how fast the small atom runs (units/second). Lower = slower.
const BUILD_DELAY = 150; // ms before the first stem starts
const BUILD_GAP = 90;    // ms between one stem starting and the next  (smaller = faster build)
const BUILD_DUR = 220;   // ms each stem takes to draw

/**
 * Self-contained: no CSS file needed.
 * The atom circles are always there (static). The STEMS (bond lines) are drawn one by one
 * (inner stems first, then the outer branches) at the moment the pattern SCROLLS INTO VIEW.
 * When all stems are drawn, the small gold atom fades in and runs forever.
 */
type Props = {
  name: PatternName;
  /** change any colour: colors={{ atom: '#fff', accent: '#d9a84f' }} or colors={lightOnDark} */
  colors?: AtomColors;
  /** gentle floating up/down. true = default, or { amplitude: 6, period: 5200 } */
  float?: boolean | FloatOptions;
  /** enable stem drawing and runner/floating motion. true by default. */
  animate?: boolean;
  /** turn the pattern the other way round: 'x' = left<->right, 'y' = top<->bottom, 'both' */
  flip?: 'x' | 'y' | 'both';
  /** ms to wait after it comes into view before the stems start (e.g. 600 to wait for a fade-in) */
  startDelay?: number;
  /** how much of the pattern must be visible before it starts (0 - 1) */
  threshold?: number;
  /** draw the stems again every time the section scrolls into view (default: only the first time) */
  replay?: boolean;
};

export default function AtomPattern({
  name, colors, float = true, animate = true, flip,
  startDelay = 0, threshold = 0.3, replay = false,
}: Props) {
  const col = { ...DEFAULT_COLORS, ...colors };
  const runnerColor = colors?.runner ?? col.accent;
  const floatAmp = float ? (typeof float === 'object' && float.amplitude != null ? float.amplitude : 6) : 0;
  const floatPeriod = typeof float === 'object' && float.period != null ? float.period : 5200;
  const { atoms, bonds, runner, alternate } = patterns[name];
  const sx = flip === 'x' || flip === 'both' ? -1 : 1;
  const sy = flip === 'y' || flip === 'both' ? -1 : 1;
  const flipTransform = `translate(${sx < 0 ? 265 : 0} ${sy < 0 ? 150 : 0}) scale(${sx} ${sy})`;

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

  const svgRef = useRef<SVGSVGElement>(null);
  const runnerRef = useRef<SVGGElement>(null);
  const glowRef = useRef<SVGCircleElement>(null);
  const floatRef = useRef<SVGGElement>(null);
  const lineRefs = useRef<(SVGLineElement | null)[]>([]);
  const haloRefs = useRef<(SVGCircleElement | null)[]>([]);
  const startRef = useRef<number | null>(null);   // time the build started (null = not scrolled into view yet)

  useEffect(() => {
    if (!animate) {
      build.timed.forEach((e, i) => {
        const line = lineRefs.current[i];
        if (!line) return;
        const b = atoms[e.to];
        line.setAttribute('x2', b.x.toFixed(2));
        line.setAttribute('y2', b.y.toFixed(2));
      });
      runnerRef.current?.setAttribute('opacity', '0');
      floatRef.current?.setAttribute('transform', 'translate(0 0)');
      return;
    }

    // ---- wait until the pattern is scrolled into view, then start building ----
    startRef.current = null;
    let io: IntersectionObserver | undefined;
    const svg = svgRef.current;
    if (svg && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            if (startRef.current === null) startRef.current = performance.now() + startDelay;
          } else if (replay) {
            startRef.current = null;               // reset so it builds again next time
          }
        },
        { threshold }
      );
      io.observe(svg);
    } else {
      startRef.current = performance.now() + startDelay;   // very old browser: just start
    }

    let raf = 0;
    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    const ease = (v: number) => 1 - Math.pow(1 - v, 3);

    const tick = (now: number) => {
      const el = startRef.current === null ? -Infinity : now - startRef.current;

      // floating in the air (slow up/down with a little sideways drift)
      if (floatAmp) {
        const fy = floatAmp * Math.sin((now / floatPeriod) * 2 * Math.PI);
        const fx = floatAmp * 0.35 * Math.sin((now / (floatPeriod * 1.37)) * 2 * Math.PI + 1);
        floatRef.current?.setAttribute('transform', `translate(${fx.toFixed(2)} ${fy.toFixed(2)})`);
      }

      // 1) stems draw one by one (only after the pattern is in view)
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

      // breathing ring around highlighted atoms (alternate = one ring after the other)
      let hi = 0;
      haloRefs.current.forEach((h) => {
        if (!h) return;
        const p = (Math.sin((now / 3200) * 2 * Math.PI + (alternate ? hi * Math.PI : 0)) + 1) / 2;
        h.setAttribute('transform', `scale(${(1 + 0.16 * p).toFixed(3)})`);
        h.setAttribute('opacity', (1 - 0.45 * p).toFixed(3));
        hi++;
      });

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io?.disconnect(); };
  }, [route, build, atoms, floatAmp, floatPeriod, alternate, animate, startDelay, threshold, replay]);

  return (
    <svg ref={svgRef} viewBox="-5 -5 275 160" width="100%" style={{ display: 'block', height: 'auto', overflow: 'visible' }} aria-hidden="true">
      <g transform={flipTransform}>
        <g ref={floatRef}>
          {/* stems – start with zero length and grow one by one */}
          <g stroke={col.bond} strokeWidth="1.5" strokeLinecap="round">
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
                  r={a.r + 5} fill={col.ringFill} stroke={col.ring} strokeWidth="1"
                />
              )}
              <circle r={a.r} fill={a.c === 'g' ? col.accent : col.atom} />
            </g>
          ))}

          {/* the small gold atom that keeps running along the bonds */}
          <g ref={runnerRef} opacity="0" transform={`translate(${route.first.x} ${route.first.y})`}>
            <circle ref={glowRef} r="6.5" fill={runnerColor} opacity=".18" />
            <circle r="2.8" fill={runnerColor} />
          </g>
        </g>
      </g>
    </svg>
  );
}
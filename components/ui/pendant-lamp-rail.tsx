"use client";

import * as React from "react";
import { createPortal } from "react-dom";

export interface PendantLamp {
  id: string;
  /** Accessible name, caption and detail title. */
  name: string;
  description?: string;
  /** Switched-off photo: a transparent cut-out on a 2:3 portrait canvas whose cord starts at the top edge, or a dark-studio macro photo when presentation="gallery". */
  image: string;
  /** Switched-on photo with the same framing, cross-faded in as the lamp lights. */
  imageOn?: string;
  /** Cord length between 0.55 and 1. Longer cords hang lower and swing more slowly. */
  drop?: number;
  /** Colour of the light (any CSS colour). Defaults to a warm mix of the chart tokens. */
  glow?: string;
  /** Short price or size tag. */
  tag?: string;
  /** Short facts listed in the detail view. */
  details?: string[];
}

export interface PendantLampRailLabels {
  close: string;
  dimmer: string;
  open: string;
}

export interface PendantLampRailProps extends React.ComponentProps<"section"> {
  items: PendantLamp[];
  eyebrow?: string;
  heading?: string;
  /** Optional subtitle below the main heading. */
  subheading?: string;
  /** Shown under the track while no lamp is lit. */
  caption?: string;
  /** Call to action rendered under the caption. */
  action?: React.ReactNode;
  /** Lights the pendants one by one until the visitor interacts. */
  autoplay?: boolean;
  /** Milliseconds each pendant stays lit during autoplay. */
  interval?: number;
  /** Controlled lit pendant. Leave undefined to let the component keep its own state. */
  active?: number | null;
  onActiveChange?: (index: number | null) => void;
  onOpenChange?: (index: number | null) => void;
  labels?: PendantLampRailLabels;
  /** "cutout" preserves the original transparent-cutout lamp rendering; "gallery" seamlessly suspends dark-studio jewelry photography on a golden chain cord. */
  presentation?: "cutout" | "gallery";
  /** Renders the stage on a deep obsidian surface with screen-blended volumetric light beams regardless of page theme. */
  darkSurface?: boolean;
  /** Optional custom action rendered inside the lifted detail dialog (e.g. Add to Bag / WhatsApp). */
  renderDetailAction?: (item: PendantLamp, close: () => void) => React.ReactNode;
}

const ASPECT = 2 / 3;
const MAX_H = 220;
const MIN_WIDE_H = 112;
const CAROUSEL_H = 236;
const FIT = 1.1;
const SPREAD = 1.48;
const SHADE = 0.88;
const CORD = 0.68;
/* Fallback cord thickness (fraction of the 2:3 frame width) when no photo is available. */
const CORD_W = 0.02;
const BAND_H = 0.0055;
const SHADE_TOP = 0.28;
const MOUTH = 0.76;
const REACH = 0.55;
const METRES = 0.5;
const GRAVITY = 9.8;
const DAMPING = 2;
const COUPLING = 0.15;
const MAX_SWING = 14;
const AMBIENT = 0.18;
const FADE = 0.1;
const SWAY = 24;
const NUDGE = 14;
const RAD = Math.PI / 180;
const DEG = 180 / Math.PI;
const DEFAULT_LABELS: PendantLampRailLabels = {
  close: "Cerrar",
  dimmer: "Intensidad de luz",
  open: "Inspeccionar brillo",
};

const THEME_LIGHT =
  "[--lamp-glow:color-mix(in_oklab,var(--color-chart-4)_68%,white)] [--lamp-accent:var(--color-chart-1)] [--pool-k:0.85] [--beam-k:0.42] [--bloom-k:0.22] [--shadow-k:0.13] [--blend:normal] dark:[--lamp-glow:color-mix(in_oklab,var(--color-chart-3)_58%,white)] dark:[--lamp-accent:var(--color-chart-3)] dark:[--pool-k:1] dark:[--beam-k:0.46] dark:[--bloom-k:0.8] dark:[--shadow-k:0.5] dark:[--blend:screen]";

const THEME_OBSIDIAN =
  "[--lamp-glow:#E8C97B] [--lamp-accent:#D4AF5A] [--pool-k:0.78] [--beam-k:0.44] [--bloom-k:0.65] [--shadow-k:0.4] [--blend:screen]";

const METAL_X =
  "linear-gradient(to right, color-mix(in oklab, #9A8B70 55%, white), #8D7A56 55%, color-mix(in oklab, #5C4E34 65%, black))";
const TRACK_BG =
  "linear-gradient(to bottom, #C8B48B 0%, #EFE2C6 18%, #9D8659 42%, #6E5D3E 72%, #3D3321 100%)";
const BRUSHED =
  "repeating-linear-gradient(90deg, transparent 0 2px, color-mix(in oklab, white 35%, transparent) 2px 3px, transparent 3px 7px)";
const CORD_BG =
  "linear-gradient(to right, color-mix(in oklab, black 73%, white), color-mix(in oklab, black 69%, white) 10%, color-mix(in oklab, black 69%, white) 20%, color-mix(in oklab, black 72.5%, white) 30%, color-mix(in oklab, black 80%, white) 40%, color-mix(in oklab, black 85.5%, white) 50%, color-mix(in oklab, black 85%, white) 60%, color-mix(in oklab, black 81%, white) 70%, color-mix(in oklab, black 77%, white) 80%, color-mix(in oklab, black 76%, white) 90%, color-mix(in oklab, black 77%, white))";
const GOLD_CHAIN_BG =
  "linear-gradient(to right, rgba(168,136,74,0.45), rgba(240,213,146,0.95) 50%, rgba(132,102,48,0.45))";
const POOL_BG =
  "radial-gradient(closest-side, color-mix(in oklab, var(--lamp-glow) 68%, transparent), color-mix(in oklab, var(--lamp-glow) 22%, transparent) 52%, transparent)";
const BEAM_GLOW = "color-mix(in oklab, var(--lamp-glow) 64%, transparent)";

type LampShape = "dome" | "globe" | "cone" | "drum";

const ART = {
  dome: {
    cap: "M88,82 L112,82 L117,100 L83,100 Z",
    shade: "M100,96 C64,98 38,126 22,210 C58,224 142,224 178,210 C162,126 136,98 100,96 Z",
    mouth: [100, 212, 74, 9],
  },
  globe: {
    cap: "M90,82 L110,82 L112,104 L88,104 Z",
    shade:
      "M100,98 C138,98 166,128 166,162 C166,196 138,224 100,224 C62,224 34,196 34,162 C34,128 62,98 100,98 Z",
    mouth: [100, 214, 26, 5],
  },
  cone: {
    cap: "M94,80 L106,80 L108,92 L92,92 Z",
    shade: "M92,90 L108,90 L170,220 C130,230 70,230 30,220 Z",
    mouth: [100, 222, 68, 8],
  },
  drum: {
    cap: "M90,82 L110,82 L114,104 L86,104 Z",
    shade: "M52,104 L148,104 L148,206 C120,214 80,214 52,206 Z",
    mouth: [100, 208, 46, 7],
  },
} as const;

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function shapeOf(item: PendantLamp): LampShape {
  const key = `${item.id} ${item.name}`.toLowerCase();
  if (/globe|lantern|sphere|orb|ball|anillo/.test(key)) return "globe";
  if (/fluted|drum|cylinder|tube|brazalete/.test(key)) return "drum";
  if (/cone|spot|arete/.test(key)) return "cone";
  return "dome";
}

type Geometry = {
  h: number;
  w: number;
  width: number;
  carousel: boolean;
  track: number;
  trackTop: number;
  adapter: number;
  pivot: number;
  cords: number[];
  reach: number[];
  metres: number[];
  overlap: boolean[];
  foot: number;
  height: number;
  inset: number;
  min: number;
  max: number;
  poolW: number;
  poolH: number;
  beamW: number;
  cordW: number;
};

function geometry(h: number, width: number, carousel: boolean, drops: number[]): Geometry {
  const w = h * ASPECT;
  const track = Math.round(clamp(h * 0.042, 6, 10));
  const trackTop = 8;
  const adapter = Math.round(clamp(h * 0.068, 8, 15));
  const pivot = trackTop + Math.round(track * 0.6) + adapter;
  const cords = drops.map((drop) => Math.round(h * CORD * drop));
  const reach = cords.map((cord) => cord + h * REACH);
  const metres = reach.map((r) => (r / h) * METRES);
  const overlap = cords.map(
    (cord, i) => i < cords.length - 1 && Math.abs(cord - (cords[i + 1] ?? 0)) < h * (MOUTH - SHADE_TOP)
  );
  const lowest = Math.max(0, ...cords) + h * 0.92;
  const inset = carousel ? 0 : Math.max(12, Math.round(w * 0.14));
  const foot = w * SHADE;
  return {
    h,
    w,
    width,
    carousel,
    track,
    trackTop,
    adapter,
    pivot,
    cords,
    reach,
    metres,
    overlap,
    foot,
    height: Math.round(pivot + lowest + h * 0.1),
    inset,
    min: inset + foot / 2,
    max: width - inset - foot / 2,
    poolW: w * 2.35,
    poolH: h * 0.9,
    beamW: w * 2.9,
    cordW: Math.max(1.2, w * CORD_W),
  };
}

function restTargets(g: Geometry, count: number, front: number | null, swipe: number) {
  if (g.carousel) {
    const gap = g.w * 1.12;
    const centre = front ?? 0;
    return Array.from({ length: count }, (_, i) => g.width / 2 + (i - centre) * gap + swipe);
  }
  const edge = Math.max(20, g.w * 0.35);
  const spacing = clamp((g.width - edge * 2) / Math.max(1, count), g.foot * 1.08, g.w * SPREAD);
  const start = (g.width - spacing * count) / 2 + spacing / 2;
  return Array.from({ length: count }, (_, i) => start + i * spacing);
}

type Sim = {
  x: number[];
  vx: number[];
  pv: number[];
  tx: number[];
  swing: number[];
  vswing: number[];
  lit: number[];
  tlit: number[];
  drag: number;
  dragX: number;
  grab: number;
  free: number;
  last: number;
  raf: number;
};

function emptySim(): Sim {
  return {
    x: [],
    vx: [],
    pv: [],
    tx: [],
    swing: [],
    vswing: [],
    lit: [],
    tlit: [],
    drag: -1,
    dragX: 0,
    grab: 0,
    free: 0,
    last: 0,
    raf: 0,
  };
}

function constrain(s: Sim, n: number, gap: number, min: number, max: number) {
  const anchor = s.drag;
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < n - 1; i++) {
      const a = s.x[i] ?? 0;
      const b = s.x[i + 1] ?? 0;
      const overlap = gap - (b - a);
      if (overlap <= 0) continue;
      if (i === anchor) s.x[i + 1] = b + overlap;
      else if (i + 1 === anchor) s.x[i] = a - overlap;
      else {
        s.x[i] = a - overlap / 2;
        s.x[i + 1] = b + overlap / 2;
      }
      const va = s.vx[i] ?? 0;
      const vb = s.vx[i + 1] ?? 0;
      if (va > vb) {
        const shared = (va + vb) / 2;
        if (i !== anchor) s.vx[i] = shared;
        if (i + 1 !== anchor) s.vx[i + 1] = shared;
      }
    }
  }
  if ((s.x[n - 1] ?? 0) > max) {
    s.x[n - 1] = max;
    s.vx[n - 1] = -Math.abs(s.vx[n - 1] ?? 0) * 0.3;
  }
  for (let i = n - 2; i >= 0; i--) {
    const limit = (s.x[i + 1] ?? 0) - gap;
    if ((s.x[i] ?? 0) > limit) {
      s.x[i] = limit;
      s.vx[i] = Math.min(s.vx[i] ?? 0, s.vx[i + 1] ?? 0);
    }
  }
  if ((s.x[0] ?? 0) < min) {
    s.x[0] = min;
    s.vx[0] = Math.abs(s.vx[0] ?? 0) * 0.3;
  }
  for (let i = 1; i < n; i++) {
    const limit = (s.x[i - 1] ?? 0) + gap;
    if ((s.x[i] ?? 0) < limit) {
      s.x[i] = limit;
      s.vx[i] = Math.max(s.vx[i] ?? 0, s.vx[i - 1] ?? 0);
    }
  }
}

function knock(s: Sim, n: number, g: Geometry) {
  for (let i = 0; i < n - 1; i++) {
    if (!g.overlap[i]) continue;
    const li = g.reach[i] ?? 1;
    const lj = g.reach[i + 1] ?? 1;
    const ai = (s.swing[i] ?? 0) * RAD;
    const aj = (s.swing[i + 1] ?? 0) * RAD;
    const xi = (s.x[i] ?? 0) - li * Math.sin(ai);
    const xj = (s.x[i + 1] ?? 0) - lj * Math.sin(aj);
    const pen = g.foot - (xj - xi);
    if (pen <= 0) continue;
    s.swing[i] = clamp((s.swing[i] ?? 0) + (pen / 2 / li) * DEG, -MAX_SWING, MAX_SWING);
    s.swing[i + 1] = clamp((s.swing[i + 1] ?? 0) - (pen / 2 / lj) * DEG, -MAX_SWING, MAX_SWING);
    const ui = (s.vx[i] ?? 0) - li * Math.cos(ai) * (s.vswing[i] ?? 0) * RAD;
    const uj = (s.vx[i + 1] ?? 0) - lj * Math.cos(aj) * (s.vswing[i + 1] ?? 0) * RAD;
    if (ui > uj) {
      const d = (1.35 * (ui - uj)) / 2;
      s.vswing[i] = (s.vswing[i] ?? 0) + (d / (li * Math.cos(ai))) * DEG;
      s.vswing[i + 1] = (s.vswing[i + 1] ?? 0) - (d / (lj * Math.cos(aj))) * DEG;
    }
  }
}

export function PendantLampRail({
  items,
  eyebrow,
  heading,
  subheading,
  caption,
  action,
  autoplay = false,
  interval = 2800,
  active: activeProp,
  onActiveChange,
  onOpenChange,
  labels = DEFAULT_LABELS,
  presentation = "cutout",
  darkSurface = false,
  renderDetailAction,
  className,
  onPointerLeave,
  ...rest
}: PendantLampRailProps) {
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const count = items.length;
  const controlled = activeProp !== undefined;
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const slots = React.useRef<(HTMLButtonElement | null)[]>([]);
  const pendulums = React.useRef<(HTMLSpanElement | null)[]>([]);
  const photos = React.useRef<(HTMLSpanElement | null)[]>([]);
  const pools = React.useRef<(HTMLSpanElement | null)[]>([]);
  const beams = React.useRef<(HTMLSpanElement | null)[]>([]);
  const sim = React.useRef(emptySim());
  const [size, setSize] = React.useState({ width: 0, h: 170, carousel: false });
  const [innerActive, setInnerActive] = React.useState<number | null>(null);
  const [focusIndex, setFocusIndex] = React.useState(0);
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);
  const [reduced, setReduced] = React.useState(false);
  const [playing, setPlaying] = React.useState(autoplay);
  const [lifted, setLifted] = React.useState<number | null>(null);
  const [dims, setDims] = React.useState<number[]>([]);
  const [failed, setFailed] = React.useState<boolean[]>([]);
  const returnFocus = React.useRef<number | null>(null);
  const opener = React.useRef<HTMLElement | null>(null);
  const pendingOpen = React.useRef(-1);
  const pointer = React.useRef({
    id: -1,
    index: -1,
    x: 0,
    y: 0,
    moved: false,
    kind: "",
    swipe: 0,
    lastX: 0,
    lastT: 0,
    v: 0,
  });
  const hover = React.useRef({ x: 0, t: 0, v: 0 });

  const requested = controlled ? activeProp : innerActive;
  const active =
    requested !== null && requested !== undefined && requested >= 0 && requested < count ? requested : null;
  const drops = React.useMemo(() => items.map((item) => clamp(item.drop ?? 0.75, 0.3, 1.2)), [items]);
  const geo = React.useMemo(() => geometry(size.h, size.width, size.carousel, drops), [size, drops]);
  const live = React.useRef({
    active: null as number | null,
    geo,
    reduced,
    count,
    openIndex: null as number | null,
    carouselIndex: 0,
    controlled,
    onActiveChange,
    onOpenChange,
  });
  live.current = {
    ...live.current,
    active,
    geo,
    reduced,
    count,
    openIndex,
    controlled,
    onActiveChange,
    onOpenChange,
  };

  const front = size.carousel ? (active ?? live.current.carouselIndex) : null;
  const litIndex = active ?? front;
  const current = litIndex === null ? null : (items[litIndex] ?? null);
  const themeVars = darkSurface ? THEME_OBSIDIAN : THEME_LIGHT;

  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  React.useEffect(() => {
    setPlaying(autoplay);
  }, [autoplay]);

  React.useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const measure = (width: number) => {
      const fit = (width - 32) / (Math.max(1, count) * ASPECT * FIT);
      const carousel = count > 1 && fit < MIN_WIDE_H;
      const h =
        Math.round(
          (carousel ? Math.min(CAROUSEL_H, Math.max(175, width * 0.56)) : Math.min(MAX_H, Math.max(84, fit))) * 10
        ) / 10;
      setSize((old) =>
        Math.abs(old.width - width) < 0.5 && old.carousel === carousel && Math.abs(old.h - h) < 0.5
          ? old
          : { width, h, carousel }
      );
    };
    measure(stage.clientWidth);
    const observer = new ResizeObserver((entries) => {
      const box = entries[0];
      if (box) measure(box.contentRect.width);
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, [count]);

  const painted = React.useRef<string[][]>([]);
  React.useLayoutEffect(() => {
    painted.current = [];
  });

  const paint = React.useCallback((i: number) => {
    const s = sim.current;
    const g = live.current.geo;
    const slot = slots.current[i];
    if (!slot) return;
    const x = s.x[i] ?? 0;
    const swing = s.swing[i] ?? 0;
    const lit = (s.lit[i] ?? AMBIENT).toFixed(3);
    const a = swing * RAD;
    const reach = (g.cords[i] ?? 0) + g.h * (MOUTH + 0.04);
    const spill = 0.1 * Math.max(s.lit[i - 1] ?? 0, s.lit[i + 1] ?? 0);
    const memo = painted.current[i] ?? (painted.current[i] = []);
    const put = (k: number, el: HTMLElement | null | undefined, prop: string, value: string) => {
      if (!el || memo[k] === value) return;
      memo[k] = value;
      el.style.setProperty(prop, value);
    };
    const beam = beams.current[i];
    const pool = pools.current[i];
    put(0, slot, "transform", `translate3d(${(x - g.w / 2).toFixed(2)}px,0,0)`);
    put(1, slot, "--lit", lit);
    put(2, pendulums.current[i], "transform", `rotate(${swing.toFixed(3)}deg)`);
    put(3, beam, "transform", `translate3d(${(x - g.beamW / 2).toFixed(2)}px,0,0) rotate(${swing.toFixed(3)}deg)`);
    put(4, beam, "--lit", lit);
    put(
      5,
      pool,
      "transform",
      `translate3d(${(x - Math.sin(a) * reach - g.poolW / 2).toFixed(1)}px,${(
        g.pivot +
        Math.cos(a) * reach -
        g.poolH / 2
      ).toFixed(1)}px,0) rotate(${(swing * 0.5).toFixed(2)}deg)`
    );
    put(6, pool, "--lit", lit);
    put(7, pool, "--pool", Math.min(1, (s.lit[i] ?? 0) + spill).toFixed(3));
  }, []);

  const step = React.useCallback(
    (now: number) => {
      const s = sim.current;
      const { count: n, geo: g } = live.current;
      const dt = s.last ? Math.min(0.05, (now - s.last) / 1000) : 1 / 60;
      s.last = now;
      const fade = 1 - Math.exp(-dt / FADE);
      for (let i = 0; i < n; i++) s.lit[i] = (s.lit[i] ?? 0) + ((s.tlit[i] ?? 0) - (s.lit[i] ?? 0)) * fade;
      const sub = Math.max(3, Math.ceil(dt / 0.011));
      const h = dt / sub;
      const couple = (COUPLING * METRES * DEG) / Math.max(1, g.h);
      const restoring = now > s.free;
      for (let k = 0; k < sub; k++) {
        for (let i = 0; i < n; i++) {
          const v = s.vx[i] ?? 0;
          s.pv[i] = v;
          if (i === s.drag) s.vx[i] = v + (-900 * ((s.x[i] ?? 0) - s.dragX) - 60 * v) * h;
          else if (restoring)
            s.vx[i] = v + (-130 * ((s.x[i] ?? 0) - (s.tx[i] ?? 0)) - 2 * Math.sqrt(130) * 0.86 * v) * h;
          else s.vx[i] = v * Math.exp(-6 * h);
          s.x[i] = (s.x[i] ?? 0) + (s.vx[i] ?? 0) * h;
        }
        if (!g.carousel && n > 0) constrain(s, n, g.foot, g.min, g.max);
        for (let i = 0; i < n; i++) {
          const accel = clamp(((s.vx[i] ?? 0) - (s.pv[i] ?? 0)) / h, -12000, 12000);
          const metres = g.metres[i] ?? 0.6;
          const sa =
            -(GRAVITY / metres) * (s.swing[i] ?? 0) - DAMPING * (s.vswing[i] ?? 0) + (accel * couple) / metres;
          s.vswing[i] = (s.vswing[i] ?? 0) + sa * h;
          const next = (s.swing[i] ?? 0) + (s.vswing[i] ?? 0) * h;
          if (Math.abs(next) > MAX_SWING) {
            s.swing[i] = Math.sign(next) * MAX_SWING;
            s.vswing[i] = -(s.vswing[i] ?? 0) * 0.2;
          } else s.swing[i] = next;
        }
        knock(s, n, g);
      }
      let busy = s.drag >= 0 || now < s.free;
      for (let i = 0; i < n; i++) {
        paint(i);
        if (busy) continue;
        if (
          Math.abs(s.vx[i] ?? 0) > 0.5 ||
          Math.abs((s.x[i] ?? 0) - (s.tx[i] ?? 0)) > 0.25 ||
          Math.abs(s.swing[i] ?? 0) > 0.02 ||
          Math.abs(s.vswing[i] ?? 0) > 0.05 ||
          Math.abs((s.lit[i] ?? 0) - (s.tlit[i] ?? 0)) > 0.002
        )
          busy = true;
      }
      if (busy) {
        s.raf = requestAnimationFrame(step);
        return;
      }
      s.raf = 0;
      s.last = 0;
      for (let i = 0; i < n; i++) {
        s.x[i] = s.tx[i] ?? 0;
        s.vx[i] = 0;
        s.swing[i] = 0;
        s.vswing[i] = 0;
        s.lit[i] = s.tlit[i] ?? 0;
        paint(i);
      }
    },
    [paint]
  );

  const kick = React.useCallback(() => {
    const s = sim.current;
    if (live.current.reduced) {
      for (let i = 0; i < live.current.count; i++) {
        s.x[i] = s.tx[i] ?? 0;
        s.vx[i] = 0;
        s.swing[i] = 0;
        s.vswing[i] = 0;
        s.lit[i] = s.tlit[i] ?? AMBIENT;
        paint(i);
      }
      return;
    }
    if (!s.raf) {
      s.last = 0;
      s.raf = requestAnimationFrame(step);
    }
  }, [paint, step]);

  const impulse = React.useCallback(
    (i: number, amount: number) => {
      const s = sim.current;
      if (live.current.reduced || i < 0 || i >= live.current.count) return;
      s.vswing[i] = (s.vswing[i] ?? 0) + amount;
      kick();
    },
    [kick]
  );

  React.useLayoutEffect(() => {
    if (!size.width) return;
    const s = sim.current;
    const xs = restTargets(geo, count, front, size.carousel ? pointer.current.swipe : 0);
    const fresh = s.x.length !== count;
    for (let i = 0; i < count; i++) {
      s.tx[i] = xs[i] ?? 0;
      if (fresh || reduced) {
        s.x[i] = s.tx[i] ?? 0;
        s.vx[i] = 0;
        s.swing[i] = s.swing[i] ?? 0;
        s.vswing[i] = s.vswing[i] ?? 0;
      }
    }
    for (const list of [s.x, s.vx, s.pv, s.tx, s.swing, s.vswing]) list.length = count;
    for (let i = 0; i < count; i++) paint(i);
    kick();
  }, [size.width, size.carousel, geo, count, front, reduced, paint, kick]);

  React.useLayoutEffect(() => {
    const s = sim.current;
    for (let i = 0; i < count; i++) {
      s.tlit[i] = (i === litIndex ? 1 : AMBIENT) * (dims[i] ?? 1);
      if (reduced || s.lit[i] === undefined) s.lit[i] = s.tlit[i] ?? AMBIENT;
    }
    s.lit.length = count;
    s.tlit.length = count;
    for (let i = 0; i < count; i++) paint(i);
    kick();
  }, [litIndex, dims, count, reduced, paint, kick]);

  const swayed = React.useRef(false);
  React.useEffect(() => {
    if (!size.width || swayed.current || reduced || count === 0) return;
    const timers = items.map((_, i) =>
      window.setTimeout(() => {
        swayed.current = true;
        impulse(i, -SWAY);
      }, 90 + i * 70)
    );
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [size.width, reduced, items, count, impulse]);

  React.useEffect(
    () => () => {
      cancelAnimationFrame(sim.current.raf);
      sim.current.raf = 0;
    },
    []
  );

  React.useLayoutEffect(() => {
    if (openIndex !== null || lifted !== null || returnFocus.current === null) return;
    const index = returnFocus.current;
    returnFocus.current = null;
    const target = opener.current?.isConnected ? opener.current : slots.current[index];
    opener.current = null;
    target?.focus({ preventScroll: true });
  }, [openIndex, lifted]);

  const choose = React.useCallback(
    (index: number | null, brush = 0) => {
      if (live.current.active === index) return;
      live.current.active = index;
      if (index !== null) {
        impulse(index - 1, NUDGE);
        impulse(index + 1, -NUDGE);
        if (brush) impulse(index, brush);
        live.current.carouselIndex = index;
      }
      if (!live.current.controlled) setInnerActive(index);
      live.current.onActiveChange?.(index);
    },
    [impulse]
  );

  const stop = React.useCallback(() => setPlaying(false), []);

  React.useEffect(() => {
    if (!playing || reduced || openIndex !== null || count === 0 || !size.width) return;
    let timer = window.setTimeout(
      function advance() {
        const now = live.current.active;
        const first = live.current.geo.carousel ? Math.min(live.current.count - 1, live.current.carouselIndex + 1) : 0;
        choose(now === null ? first : (now + 1) % live.current.count);
        timer = window.setTimeout(advance, interval);
      },
      active === null ? 1000 : interval
    );
    return () => window.clearTimeout(timer);
  }, [playing, reduced, openIndex, count, interval, size.width, choose, active]);

  const open = React.useCallback(
    (index: number) => {
      const from = document.activeElement;
      opener.current = from instanceof HTMLElement && from !== document.body ? from : null;
      stop();
      choose(index);
      setOpenIndex(index);
      live.current.onOpenChange?.(index);
    },
    [choose, stop]
  );

  const closeDetail = React.useCallback(() => {
    const index = live.current.openIndex;
    if (index === null) return;
    returnFocus.current = index;
    setOpenIndex(null);
    live.current.onOpenChange?.(null);
    impulse(index, (index % 2 ? 1 : -1) * 30);
  }, [impulse]);

  const sourceRect = React.useCallback(() => {
    const index = live.current.openIndex;
    return index === null ? null : (photos.current[index]?.getBoundingClientRect() ?? null);
  }, []);
  const onLift = React.useCallback((lift: boolean) => setLifted(lift ? live.current.openIndex : null), []);
  const onDim = React.useCallback((value: number) => {
    const index = live.current.openIndex;
    if (index === null) return;
    setDims((old) => {
      const next = Array.from({ length: live.current.count }, (_, i) => old[i] ?? 1);
      next[index] = clamp(value, 0, 1);
      return next;
    });
  }, []);
  const markFailed = React.useCallback((index: number) => {
    setFailed((old) =>
      old[index] ? old : Array.from({ length: live.current.count }, (_, i) => (i === index ? true : (old[i] ?? false)))
    );
  }, []);

  function nearest(clientX: number, clientY: number) {
    const stage = stageRef.current;
    if (!stage) return null;
    const box = stage.getBoundingClientRect();
    const x = clientX - box.left;
    const y = clientY - box.top;
    const g = live.current.geo;
    if (y < 0 || y > g.height + 24) return null;
    const s = sim.current;
    let best: number | null = null;
    let distance = Infinity;
    let held = Infinity;
    for (let i = 0; i < live.current.count; i++) {
      const tip = (s.x[i] ?? 0) - Math.sin((s.swing[i] ?? 0) * RAD) * (g.reach[i] ?? 0);
      const d = Math.abs(x - tip);
      if (i === live.current.active) held = d;
      if (d < g.w * 0.72 && d < distance) {
        best = i;
        distance = d;
      }
    }
    if (best !== null && best !== live.current.active && held < g.w * 0.72 && distance + 8 > held)
      return live.current.active;
    return best;
  }

  const onPointerMove = (event: React.PointerEvent) => {
    const p = pointer.current;
    const s = sim.current;
    const stage = stageRef.current;
    const now = performance.now();
    if (p.id === event.pointerId && stage) {
      const dx = event.clientX - p.x;
      if (!p.moved && Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(event.clientY - p.y)) {
        p.moved = true;
        stop();
        if (stage.isConnected) stage.setPointerCapture(event.pointerId);
        if (!live.current.geo.carousel && p.index >= 0) {
          s.drag = p.index;
          s.grab = event.clientX - stage.getBoundingClientRect().left - (s.x[p.index] ?? 0);
        }
      }
      if (p.moved) {
        const v = (event.clientX - p.lastX) / Math.max(1, now - p.lastT);
        p.v = p.v * 0.6 + v * 0.4;
        p.lastX = event.clientX;
        p.lastT = now;
        if (s.drag >= 0) {
          s.dragX = event.clientX - stage.getBoundingClientRect().left - s.grab;
          s.free = now + 900;
          kick();
        } else if (live.current.geo.carousel) {
          p.swipe = dx;
          const xs = restTargets(
            live.current.geo,
            live.current.count,
            live.current.active ?? live.current.carouselIndex,
            dx
          );
          for (let i = 0; i < live.current.count; i++) s.tx[i] = xs[i] ?? 0;
          kick();
        }
      }
      return;
    }
    const last = hover.current;
    const v = last.t ? (event.clientX - last.x) / Math.max(1, now - last.t) : 0;
    hover.current = { x: event.clientX, t: now, v: last.v * 0.5 + v * 0.5 };
    if (event.pointerType !== "mouse" || live.current.geo.carousel || live.current.openIndex !== null) return;
    const hit = nearest(event.clientX, event.clientY);
    if (hit !== null && hit !== live.current.active) {
      stop();
      choose(hit, clamp(-hover.current.v * 16, -22, 22));
    }
  };

  const onPointerDown = (event: React.PointerEvent) => {
    if (event.button !== 0) return;
    const hit = nearest(event.clientX, event.clientY);
    const now = performance.now();
    pendingOpen.current = -1;
    pointer.current = {
      id: event.pointerId,
      index: hit ?? -1,
      x: event.clientX,
      y: event.clientY,
      moved: false,
      kind: event.pointerType,
      swipe: 0,
      lastX: event.clientX,
      lastT: now,
      v: 0,
    };
  };

  const finishPointer = (event: React.PointerEvent, cancelled: boolean) => {
    const p = pointer.current;
    if (p.id !== event.pointerId) return;
    const s = sim.current;
    const stage = stageRef.current;
    if (stage?.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId);
    pointer.current = { ...p, id: -1 };
    const now = performance.now();
    if (s.drag >= 0) {
      s.vx[s.drag] = now - p.lastT > 90 ? 0 : clamp(p.v * 1000, -2500, 2500);
      s.drag = -1;
      s.free = now + 350;
      kick();
      return;
    }
    if (p.moved && live.current.geo.carousel) {
      const dx = event.clientX - p.x;
      const from = live.current.active ?? live.current.carouselIndex;
      const shift = Math.abs(dx) > 40 || Math.abs(p.v) > 0.45 ? (dx < 0 ? 1 : -1) : 0;
      pointer.current.swipe = 0;
      const next = clamp(from + shift, 0, live.current.count - 1);
      if (next === from) {
        const xs = restTargets(live.current.geo, live.current.count, from, 0);
        for (let i = 0; i < live.current.count; i++) s.tx[i] = xs[i] ?? 0;
        kick();
      }
      choose(next);
      return;
    }
    if (cancelled || p.moved || p.index < 0) return;
    stop();
    if (p.kind !== "mouse" && live.current.active !== p.index) choose(p.index);
    else pendingOpen.current = p.index;
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    stop();
    const from = active ?? focusIndex;
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
        ? count - 1
        : clamp(from + (event.key === "ArrowRight" ? 1 : -1), 0, count - 1);
    setFocusIndex(next);
    choose(next);
    slots.current[next]?.focus({ preventScroll: true });
  };

  const trackLeft = geo.carousel ? -4 : geo.inset;
  const carouselIndex = size.carousel ? front : null;
  const adapterW = Math.round(clamp(geo.w * 0.18, 12, 24));

  return (
    <section
      {...rest}
      data-slot="pendant-lamp-rail"
      data-mode={size.carousel ? "carousel" : "rail"}
      data-active={active ?? ""}
      aria-roledescription="riel iluminado interactivo"
      className={`relative isolate w-full overflow-hidden ${
        darkSurface ? "bg-[#090807] text-[#F5F1E8]" : "bg-background text-foreground"
      } ${themeVars} ${className ?? ""}`}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        if (
          event.pointerType === "mouse" &&
          pointer.current.id < 0 &&
          !size.carousel &&
          live.current.openIndex === null &&
          !document.activeElement?.matches("[data-lamp]:focus-visible")
        )
          choose(null);
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: darkSurface
            ? "radial-gradient(65% 55% at 50% 42%, rgba(212, 175, 90, 0.08), transparent 72%)"
            : "radial-gradient(62% 48% at 50% 46%, color-mix(in oklab, var(--color-foreground) 4%, transparent), transparent)",
        }}
      />

      {(eyebrow || heading || subheading) && (
        <header className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-3 px-6 pt-10 text-center sm:pt-14">
          {eyebrow && (
            <p
              className={`text-xs font-medium tracking-[0.14em] ${
                darkSurface ? "text-[#C9B382]" : "text-muted-foreground"
              }`}
            >
              {eyebrow}
            </p>
          )}
          {heading && (
            <h1
              className="text-balance font-display text-4xl font-medium tracking-tight sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
            >
              {heading}
            </h1>
          )}
          {subheading && (
            <p
              className={`max-w-[54ch] text-balance text-sm leading-relaxed sm:text-base ${
                darkSurface ? "text-[#BEB6A7]" : "text-muted-foreground"
              }`}
            >
              {subheading}
            </p>
          )}
        </header>
      )}

      <div
        ref={stageRef}
        data-stage
        role="group"
        aria-label={heading ?? "Galería suspendida de joyería"}
        className="relative mx-auto mt-6 w-full max-w-6xl touch-pan-y select-none"
        style={{ height: geo.height, overflowX: "clip" }}
        onPointerMove={onPointerMove}
        onPointerDown={onPointerDown}
        onPointerUp={(event) => finishPointer(event, false)}
        onPointerCancel={(event) => finishPointer(event, true)}
        onKeyDown={onKeyDown}
      >
        {/* Volumetric light beams and floor pools */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{ visibility: size.width ? undefined : "hidden" }}
        >
          {items.map((item, i) => {
            const cord = geo.cords[i] ?? 0;
            const apex = cord + geo.h * 0.12;
            const hidden = lifted === i ? "hidden" : undefined;
            return (
              <React.Fragment key={item.id}>
                <span
                  ref={(node) => {
                    beams.current[i] = node;
                  }}
                  data-beam={i}
                  className="absolute left-0 will-change-transform [mix-blend-mode:var(--blend)]"
                  style={{
                    top: geo.pivot,
                    width: geo.beamW,
                    height: cord + geo.h * 1.45,
                    transformOrigin: "50% 0",
                    visibility: hidden,
                    opacity: "calc(var(--lit, 0) * var(--beam-k))",
                    background: `conic-gradient(from 144deg at 50% ${apex.toFixed(
                      1
                    )}px, transparent 0deg, ${BEAM_GLOW} 22deg, ${BEAM_GLOW} 50deg, transparent 72deg)`,
                    WebkitMaskImage: `linear-gradient(to bottom, transparent ${(cord * 0.5).toFixed(1)}px, black ${(
                      cord +
                      geo.h * 0.25
                    ).toFixed(1)}px, black ${(cord + geo.h * 0.96).toFixed(1)}px, transparent)`,
                    maskImage: `linear-gradient(to bottom, transparent ${(cord * 0.5).toFixed(1)}px, black ${(
                      cord +
                      geo.h * 0.25
                    ).toFixed(1)}px, black ${(cord + geo.h * 0.96).toFixed(1)}px, transparent)`,
                    ["--lamp-glow" as string]: item.glow,
                  }}
                />
                <span
                  ref={(node) => {
                    pools.current[i] = node;
                  }}
                  data-pool={i}
                  className="absolute left-0 top-0 rounded-full will-change-transform [mix-blend-mode:var(--blend)]"
                  style={{
                    width: geo.poolW,
                    height: geo.poolH,
                    visibility: hidden,
                    opacity: "calc(var(--pool, 0) * var(--pool-k))",
                    background: POOL_BG,
                    ["--lamp-glow" as string]: item.glow,
                  }}
                />
              </React.Fragment>
            );
          })}
        </div>

        {/* Architectural brushed brass track */}
        <div
          aria-hidden="true"
          data-track
          className="pointer-events-none absolute z-[1]"
          style={{
            left: trackLeft,
            right: trackLeft,
            top: geo.trackTop,
            height: geo.track,
            visibility: size.width ? undefined : "hidden",
          }}
        >
          <div
            className="absolute inset-x-0 h-3 rounded-full bg-black/50 blur-[6px]"
            style={{ top: geo.track + 1 }}
          />
          <div
            className="absolute inset-0 rounded-[3px]"
            style={{
              background: TRACK_BG,
              boxShadow: "0 1px 0 rgba(255, 244, 214, 0.22)",
            }}
          />
          <div
            className="absolute inset-0 rounded-[3px] opacity-40 mix-blend-overlay"
            style={{ background: BRUSHED }}
          />
          <div className="absolute inset-x-1 bottom-[18%] h-px bg-black/45" />
          {!geo.carousel &&
            [0, 1].map((side) => (
              <div
                key={side}
                className="absolute top-1/2 -translate-y-1/2 rounded-[3px]"
                style={{
                  [side ? "right" : "left"]: -2,
                  width: Math.max(10, geo.track * 1.3),
                  height: geo.track * 1.9,
                  background: METAL_X,
                  boxShadow: "0 3px 8px rgba(0,0,0,0.45)",
                }}
              >
                <span className="absolute left-1/2 top-1/2 size-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/40" />
              </div>
            ))}
        </div>

        {/* Hanging pieces */}
        {items.map((item, i) => {
          const lit = litIndex === i;
          const cord = geo.cords[i] ?? 0;
          return (
            <button
              key={item.id}
              ref={(node) => {
                slots.current[i] = node;
              }}
              type="button"
              data-lamp={i}
              data-lit={lit ? "true" : "false"}
              tabIndex={i === (active ?? focusIndex) ? 0 : -1}
              aria-label={item.name}
              aria-describedby={`${uid}-caption`}
              aria-pressed={lit}
              className="group absolute left-0 cursor-pointer outline-none"
              style={{
                top: geo.pivot - geo.adapter,
                width: geo.w,
                height: geo.adapter + cord + geo.h * 0.92,
                zIndex: lit ? 20 : 10,
                visibility: lifted === i || !size.width ? "hidden" : undefined,
                transform: `translate3d(${((sim.current.x[i] ?? 0) - geo.w / 2).toFixed(2)}px,0,0)`,
                ["--lit" as string]: (sim.current.lit[i] ?? AMBIENT).toFixed(3),
                ["--lamp-glow" as string]: item.glow,
              }}
              onFocus={() => {
                setFocusIndex(i);
                if (pointer.current.id < 0) {
                  stop();
                  choose(i);
                }
              }}
              onClick={(event) => {
                const pending = pendingOpen.current;
                pendingOpen.current = -1;
                if (event.detail === 0 || pending === i) open(i);
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 rounded-b-[4px] rounded-t-[2px]"
                style={{
                  width: adapterW,
                  height: geo.adapter,
                  background: METAL_X,
                  boxShadow: "0 2px 5px rgba(0,0,0,0.45)",
                }}
              >
                <span className="absolute inset-x-[18%] top-[30%] h-px bg-white/45" />
              </span>
              <span
                ref={(node) => {
                  pendulums.current[i] = node;
                }}
                data-pendulum
                className="pointer-events-none absolute inset-x-0 bottom-0 will-change-transform"
                style={{
                  top: geo.adapter,
                  transformOrigin: "50% 0",
                  transform: `rotate(${(sim.current.swing[i] ?? 0).toFixed(3)}deg)`,
                }}
              >
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-0 -translate-x-1/2 rounded-b-[1px]"
                  style={{
                    width: Math.max(3, geo.cordW * 2.2),
                    height: Math.max(3, geo.adapter * 0.45),
                    background: METAL_X,
                  }}
                />
                <span
                  aria-hidden="true"
                  data-cord
                  className="absolute inset-x-0 top-0 overflow-hidden"
                  style={{ height: cord + (presentation === "gallery" ? 18 : 0) }}
                >
                  {presentation === "gallery" ? (
                    <span
                      className="absolute left-1/2 top-0 h-full w-[1.5px] -translate-x-1/2"
                      style={{
                        background: GOLD_CHAIN_BG,
                        opacity: "calc(0.5 + var(--lit, 0) * 0.5)",
                      }}
                    />
                  ) : failed[i] ? (
                    <span
                      className="absolute inset-0 origin-top"
                      style={{ background: CORD_BG, transform: `scaleX(${CORD_W})` }}
                    />
                  ) : (
                    <CordPhoto item={item} height={geo.h} shift={`${cord}px`} stretch={cord / (BAND_H * geo.h)} />
                  )}
                </span>
                <span
                  ref={(node) => {
                    photos.current[i] = node;
                  }}
                  data-photo
                  className="absolute inset-x-0"
                  style={{
                    top: cord,
                    height: geo.h,
                    ["--bloom-r" as string]: `${(geo.w * 0.08).toFixed(1)}px`,
                  }}
                >
                  <LampPhoto
                    item={item}
                    failed={!!failed[i]}
                    onFail={() => markFailed(i)}
                    shadow={presentation !== "gallery"}
                    presentation={presentation}
                  />
                  <span
                    aria-hidden="true"
                    data-focus-ring
                    className="absolute rounded-2xl opacity-0 ring-2 ring-[#D4AF5A] ring-offset-2 ring-offset-[#090807] transition-opacity group-focus-visible:opacity-100 motion-reduce:transition-none"
                    style={{
                      left: "4%",
                      right: "4%",
                      top: "8%",
                      bottom: "8%",
                    }}
                  />
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {size.carousel && count > 1 && (
        <div aria-hidden="true" className="relative z-10 mt-2 flex justify-center gap-2">
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              tabIndex={-1}
              data-dot={i}
              aria-current={carouselIndex === i}
              onClick={() => {
                stop();
                choose(i);
              }}
              className={`h-1.5 rounded-full outline-none transition-[width,background-color] duration-300 focus-visible:ring-2 focus-visible:ring-[#D4AF5A] motion-reduce:transition-none ${
                carouselIndex === i
                  ? "w-7 bg-[var(--lamp-accent)]"
                  : darkSurface
                  ? "w-1.5 bg-white/25 hover:bg-white/45"
                  : "w-1.5 bg-foreground/25 hover:bg-foreground/45"
              }`}
            />
          ))}
        </div>
      )}

      {/* Active piece caption + CTA bar */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-5 px-6 pb-12 pt-4 text-center sm:pb-16">
        <div id={`${uid}-caption`} aria-live="polite" className="min-h-[4.25rem]">
          <p className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-base font-medium tracking-tight sm:text-lg">
            <span className="font-display text-xl sm:text-2xl">{current ? current.name : caption}</span>
            {current?.tag && (
              <>
                <span aria-hidden="true" className={darkSurface ? "text-[#7A7162]" : "text-muted-foreground"}>
                  ·
                </span>
                <span
                  className={`font-mono text-sm tabular-nums ${
                    darkSurface ? "text-[#E2C278]" : "text-muted-foreground"
                  }`}
                >
                  {current.tag}
                </span>
              </>
            )}
          </p>
          {current?.description ? (
            <p
              className={`mx-auto mt-1.5 max-w-[52ch] text-balance text-sm leading-relaxed ${
                darkSurface ? "text-[#ADA494]" : "text-muted-foreground"
              }`}
            >
              {current.description}
            </p>
          ) : (
            !current && (
              <p className={`mx-auto mt-1 text-xs ${darkSurface ? "text-[#8A8275]" : "text-muted-foreground"}`}>
                Desliza el cursor sobre el riel o toca cualquier pieza para iluminar su acabado en oro 18k.
              </p>
            )
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {action}
          {current && litIndex !== null && (
            <button
              type="button"
              data-open
              onClick={() => open(litIndex)}
              aria-label={`${labels.open}: ${current.name}`}
              className={`inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full border px-5 py-2.5 text-xs font-medium tracking-wide outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#D4AF5A] motion-reduce:transition-none ${
                darkSurface
                  ? "border-[#D4AF5A]/40 bg-[#151310] text-[#EFE5D1] hover:border-[#D4AF5A] hover:bg-[#1E1A14]"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              <span>{labels.open}</span>
            </button>
          )}
        </div>
      </div>

      {openIndex !== null && items[openIndex] && (
        <Detail
          uid={uid}
          item={items[openIndex]}
          index={openIndex}
          total={count}
          labels={labels}
          reduced={reduced}
          dim={dims[openIndex] ?? 1}
          failed={!!failed[openIndex]}
          presentation={presentation}
          darkSurface={darkSurface}
          renderDetailAction={renderDetailAction}
          onFail={() => markFailed(openIndex)}
          onDim={onDim}
          source={sourceRect}
          onLift={onLift}
          onClose={closeDetail}
        />
      )}
    </section>
  );
}

function CordPhoto({
  item,
  height,
  shift,
  stretch,
}: {
  item: PendantLamp;
  height: number | string;
  shift: string;
  stretch: number;
}) {
  const hide = (event: { currentTarget: HTMLImageElement }) => {
    event.currentTarget.style.display = "none";
  };
  const className = "pointer-events-none absolute inset-x-0 top-0 w-full max-w-none select-none object-contain object-top";
  const style = {
    height,
    transformOrigin: "50% 0",
    transform: `translateY(${shift}) scaleY(${(-stretch).toFixed(2)})`,
  };
  return (
    <>
      <img src={item.image} alt="" draggable={false} referrerPolicy="no-referrer" className={className} style={style} onError={hide} />
      {item.imageOn && (
        <img
          src={item.imageOn}
          alt=""
          draggable={false}
          referrerPolicy="no-referrer"
          className={className}
          style={{ ...style, opacity: "var(--lit, 0)" }}
          onError={hide}
        />
      )}
    </>
  );
}

function LampPhoto({
  item,
  failed,
  onFail,
  shadow,
  presentation,
}: {
  item: PendantLamp;
  failed: boolean;
  onFail: () => void;
  shadow: boolean;
  presentation: "cutout" | "gallery";
}) {
  if (failed) return <LampArt shape={shapeOf(item)} />;
  const hide = (event: { currentTarget: HTMLImageElement }) => {
    event.currentTarget.style.display = "none";
  };

  if (presentation === "gallery") {
    const galleryMask =
      "radial-gradient(ellipse 68% 72% at 50% 48%, black 52%, rgba(0,0,0,0.85) 70%, transparent 96%)";
    return (
      <span
        className="pointer-events-none absolute inset-0 block overflow-hidden"
        style={{
          WebkitMaskImage: galleryMask,
          maskImage: galleryMask,
        }}
      >
        {/* Specular warm halo bloom behind gold metal */}
        <img
          data-bloom
          src={item.imageOn || item.image}
          alt=""
          aria-hidden="true"
          draggable={false}
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 size-full select-none object-contain object-center mix-blend-screen"
          style={{
            opacity: "calc(var(--lit, 0) * var(--bloom-k))",
            filter: "blur(var(--bloom-r, 12px)) saturate(1.4) brightness(1.15)",
          }}
          onError={hide}
        />
        {/* Primary dark-studio macro photo blended seamlessly into the obsidian stage */}
        <img
          data-off
          src={item.image}
          alt=""
          draggable={false}
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 size-full select-none object-contain object-center mix-blend-screen transition-[filter] duration-150"
          style={{
            filter:
              "brightness(calc(0.58 + var(--lit, 0) * 0.62)) contrast(calc(1.04 + var(--lit, 0) * 0.08)) saturate(calc(0.88 + var(--lit, 0) * 0.28))",
          }}
          onError={onFail}
        />
      </span>
    );
  }

  const photo = "pointer-events-none absolute inset-0 size-full select-none object-contain object-top";
  const mask = `url("${item.image}") top center / contain no-repeat`;
  return (
    <>
      {shadow && (
        <span
          aria-hidden="true"
          data-shadow
          className="pointer-events-none absolute inset-0 bg-black blur-[3px]"
          style={{
            opacity: "var(--shadow-k)",
            transform: "translate(5%, 2.5%)",
            clipPath: "inset(30% 0 0 0)",
            WebkitMask: mask,
            mask,
          }}
        />
      )}
      {item.imageOn && (
        <img
          data-bloom
          src={item.imageOn}
          alt=""
          aria-hidden="true"
          draggable={false}
          referrerPolicy="no-referrer"
          className={photo}
          style={{
            opacity: "calc(var(--lit, 0) * var(--bloom-k))",
            filter: "blur(var(--bloom-r, 10px)) saturate(1.35) brightness(1.1)",
          }}
          onError={hide}
        />
      )}
      <img
        data-off
        src={item.image}
        alt=""
        draggable={false}
        referrerPolicy="no-referrer"
        className={photo}
        onError={onFail}
      />
      {item.imageOn && (
        <img
          data-on
          src={item.imageOn}
          alt=""
          draggable={false}
          referrerPolicy="no-referrer"
          className={photo}
          style={{ opacity: "var(--lit, 0)" }}
          onError={hide}
        />
      )}
    </>
  );
}

function LampArt({ shape }: { shape: LampShape }) {
  const id = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const art = ART[shape];
  const [cx, cy, rx, ry] = art.mouth;
  return (
    <svg
      data-fallback={shape}
      aria-hidden="true"
      viewBox="0 0 200 300"
      preserveAspectRatio="xMidYMin meet"
      className="pointer-events-none absolute inset-0 size-full overflow-visible"
    >
      <defs>
        <linearGradient id={`${id}-v`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="white" stopOpacity="0.3" />
          <stop offset="0.35" stopColor="white" stopOpacity="0.06" />
          <stop offset="0.75" stopColor="black" stopOpacity="0.12" />
          <stop offset="1" stopColor="black" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      <rect
        x={100 - 100 * CORD_W}
        y="0"
        width={200 * CORD_W}
        height="90"
        style={{ fill: "color-mix(in oklab, black 80%, white)" }}
      />
      <path d={art.cap} style={{ fill: "#8D7A56" }} />
      <path d={art.shade} style={{ fill: "#C5A153" }} />
      <path d={art.shade} fill={`url(#${id}-v)`} />
      <ellipse
        cx={cx}
        cy={cy}
        rx={rx}
        ry={ry}
        style={{ fill: "var(--lamp-glow)", opacity: "calc(0.25 + var(--lit, 0) * 0.75)" }}
      />
    </svg>
  );
}

type DetailProps = {
  uid: string;
  item: PendantLamp;
  index: number;
  total: number;
  labels: PendantLampRailLabels;
  reduced: boolean;
  dim: number;
  failed: boolean;
  presentation: "cutout" | "gallery";
  darkSurface: boolean;
  renderDetailAction?: (item: PendantLamp, close: () => void) => React.ReactNode;
  onFail: () => void;
  onDim: (value: number) => void;
  source: () => DOMRect | null;
  onLift: (lifted: boolean) => void;
  onClose: () => void;
};

function Detail({
  uid,
  item,
  index,
  total,
  labels,
  reduced,
  dim,
  failed,
  presentation,
  darkSurface,
  renderDetailAction,
  onFail,
  onDim,
  source,
  onLift,
  onClose,
}: DetailProps) {
  const dialogRef = React.useRef<HTMLDivElement | null>(null);
  const figureRef = React.useRef<HTMLDivElement | null>(null);
  const swayRef = React.useRef<HTMLDivElement | null>(null);
  const rangeRef = React.useRef<HTMLInputElement | null>(null);
  const [shown, setShown] = React.useState(false);
  const closing = React.useRef(false);
  const titleId = `${uid}-detail-title`;
  const rangeId = `${uid}-dimmer`;
  const percent = Math.round(dim * 100);
  const themeVars = darkSurface ? THEME_OBSIDIAN : THEME_LIGHT;

  React.useLayoutEffect(() => {
    const figure = figureRef.current;
    const from = source();
    rangeRef.current?.focus({ preventScroll: true });
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let flight: Animation | null = null;
    let sway: Animation | null = null;
    if (figure && from && !reduced && from.width > 0) {
      const to = figure.getBoundingClientRect();
      const scale = from.height / to.height;
      const dx = from.left + from.width / 2 - (to.left + to.width / 2);
      const dy = from.top - to.top;
      const lift = Math.min(90, Math.abs(dy) * 0.25 + 30);
      onLift(true);
      flight = figure.animate(
        [
          { transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
          {
            transform: `translate(${dx * 0.4}px, ${dy * 0.4 - lift}px) scale(${((scale + 1) / 2) * 1.03}) rotate(${
              dx > 0 ? -2.5 : 2.5
            }deg)`,
            offset: 0.5,
          },
          { transform: "none" },
        ],
        { duration: 680, easing: "cubic-bezier(.22,.85,.3,1)" }
      );
      sway =
        swayRef.current?.animate(
          [
            { transform: "rotate(0deg)" },
            { transform: `rotate(${dx > 0 ? 2.2 : -2.2}deg)`, offset: 0.22 },
            { transform: `rotate(${dx > 0 ? -1.3 : 1.3}deg)`, offset: 0.5 },
            { transform: `rotate(${dx > 0 ? 0.6 : -0.6}deg)`, offset: 0.76 },
            { transform: "rotate(0deg)" },
          ],
          { duration: 1700, delay: 560, easing: "ease-in-out" }
        ) ?? null;
    }
    const raf = requestAnimationFrame(() => setShown(true));
    return () => {
      cancelAnimationFrame(raf);
      flight?.cancel();
      sway?.cancel();
      document.body.style.overflow = overflow;
      onLift(false);
    };
  }, [source, reduced, onLift]);

  const dismiss = React.useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    setShown(false);
    const figure = figureRef.current;
    const to = source();
    if (!figure || !to || reduced || to.width === 0) {
      onClose();
      return;
    }
    const from = figure.getBoundingClientRect();
    const scale = to.height / from.height;
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top - from.top;
    const animation = figure.animate(
      [
        { transform: "none" },
        { transform: `translate(${dx * 0.6}px, ${dy * 0.6 - 30}px) scale(${(scale + 1) / 2})`, offset: 0.55 },
        { transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
      ],
      { duration: 560, easing: "cubic-bezier(.45,0,.55,1)", fill: "forwards" }
    );
    animation.onfinish = () => onClose();
  }, [source, reduced, onClose]);

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const dialog = dialogRef.current;
      if (!dialog || dialog.contains(event.target as Node)) return;
      if (event.key === "Escape") {
        event.preventDefault();
        dismiss();
      } else if (event.key === "Tab") {
        const first = dialog.querySelector("button, input, a");
        if (first instanceof HTMLElement) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [dismiss]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      dismiss();
      return;
    }
    if (event.key !== "Tab") return;
    const controls = [...(dialogRef.current?.querySelectorAll("button, input, a") ?? [])].filter(
      (node): node is HTMLElement => node instanceof HTMLElement && !(node as HTMLButtonElement).disabled
    );
    const first = controls[0];
    const last = controls.at(-1);
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      data-slot="pendant-lamp-detail"
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overflow-x-hidden p-6 ${
        darkSurface ? "text-[#F5F1E8]" : "text-foreground"
      } ${themeVars}`}
      onKeyDown={onKeyDown}
    >
      <div
        aria-hidden="true"
        className={`absolute inset-0 backdrop-blur-xl transition-opacity duration-300 motion-reduce:transition-none ${
          darkSurface ? "bg-[#090807]/94" : "bg-background/90"
        } ${shown ? "opacity-100" : "opacity-0"}`}
        onClick={dismiss}
      />
      <button
        type="button"
        onClick={dismiss}
        className={`absolute right-5 top-5 z-10 inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-xs font-medium tracking-wide outline-none transition-[opacity,color] duration-300 focus-visible:ring-2 focus-visible:ring-[#D4AF5A] motion-reduce:transition-none ${
          darkSurface ? "text-[#BFB6A5] hover:text-white" : "text-muted-foreground hover:text-foreground"
        } ${shown ? "opacity-100" : "opacity-0"}`}
      >
        {labels.close}
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="size-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <path d="M3 3l10 10M13 3L3 13" />
        </svg>
      </button>

      <div className="relative grid w-full max-w-4xl items-center gap-8 pt-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] sm:gap-12">
        <div
          data-dimmer-scene
          className="relative flex justify-center"
          style={{
            ["--dim" as string]: dim.toFixed(2),
            ["--lit" as string]: dim.toFixed(2),
            ["--lamp-glow" as string]: item.glow,
          }}
        >
          <div
            ref={figureRef}
            data-figure
            className="relative aspect-[2/3] h-[min(42vh,320px)] origin-top sm:h-[min(62vh,460px)]"
          >
            {presentation === "gallery" ? (
              <span
                aria-hidden="true"
                data-cord
                className="pointer-events-none absolute left-1/2 w-[1.5px] -translate-x-1/2"
                style={{ top: "-60vh", height: "calc(60vh + 28px)", background: GOLD_CHAIN_BG }}
              />
            ) : failed ? (
              <span
                aria-hidden="true"
                data-cord
                className="pointer-events-none absolute inset-x-0 origin-top"
                style={{ top: "-60vh", height: "calc(60vh + 2px)", background: CORD_BG, transform: `scaleX(${CORD_W})` }}
              />
            ) : (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 origin-top"
                  style={{ top: "-60vh", bottom: "300%", background: CORD_BG, transform: `scaleX(${CORD_W})` }}
                />
                <span
                  aria-hidden="true"
                  data-cord
                  className="pointer-events-none absolute inset-x-0 overflow-hidden"
                  style={{ top: "-200%", height: "200%" }}
                >
                  <CordPhoto item={item} height="50%" shift="200%" stretch={2 / BAND_H} />
                </span>
              </>
            )}

            <span
              aria-hidden="true"
              data-detail-pool
              className="pointer-events-none absolute rounded-full [mix-blend-mode:var(--blend)]"
              style={{
                left: "-48%",
                width: "196%",
                top: "32%",
                height: "96%",
                background: POOL_BG,
                opacity: "calc(var(--dim) * var(--pool-k))",
              }}
            />
            <span
              aria-hidden="true"
              data-detail-beam
              className="pointer-events-none absolute [mix-blend-mode:var(--blend)]"
              style={{
                left: "-100%",
                width: "300%",
                top: "12%",
                height: "150%",
                opacity: "calc(var(--dim) * var(--beam-k))",
                background: `conic-gradient(from 144deg at 50% 0%, transparent 0deg, ${BEAM_GLOW} 22deg, ${BEAM_GLOW} 50deg, transparent 72deg)`,
                WebkitMaskImage: "linear-gradient(to bottom, transparent 12%, black 34%, black 66%, transparent)",
                maskImage: "linear-gradient(to bottom, transparent 12%, black 34%, black 66%, transparent)",
              }}
            />
            <div ref={swayRef} className="absolute inset-0 origin-top" style={{ ["--bloom-r" as string]: "18px" }}>
              <LampPhoto item={item} failed={failed} onFail={onFail} shadow={false} presentation={presentation} />
            </div>
          </div>
        </div>

        <div
          className={`flex flex-col gap-5 text-center transition-[opacity,transform] delay-150 duration-500 motion-reduce:transition-none sm:text-left ${
            shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
          }`}
        >
          <p className={`font-mono text-xs tracking-[0.2em] ${darkSurface ? "text-[#A79E8D]" : "text-muted-foreground"}`}>
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </p>
          <div className="flex flex-col gap-2">
            <h3 id={titleId} className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
              {item.name}
            </h3>
            {item.tag && (
              <p className="font-mono text-base font-medium tabular-nums text-[#E2C278]">
                {item.tag}
              </p>
            )}
            {item.description && (
              <p className={`text-sm leading-relaxed ${darkSurface ? "text-[#BEB6A7]" : "text-muted-foreground"}`}>
                {item.description}
              </p>
            )}
          </div>

          {item.details && item.details.length > 0 && (
            <p
              className={`text-xs leading-relaxed ${
                darkSurface ? "text-[#9F9788]" : "text-muted-foreground"
              }`}
            >
              {item.details.join(" · ")}
            </p>
          )}

          <div
            className={`flex flex-col gap-2.5 rounded-xl border p-4 text-left ${
              darkSurface
                ? "border-white/10 bg-[#141210]"
                : "border-border bg-card/60"
            }`}
          >
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor={rangeId}
                className={darkSurface ? "font-medium text-[#C9B382]" : "font-medium text-muted-foreground"}
              >
                {labels.dimmer}
              </label>
              <span data-dim-value className="font-mono tabular-nums">
                {percent}%
              </span>
            </div>
            <input
              ref={rangeRef}
              id={rangeId}
              type="range"
              min={0}
              max={100}
              step={1}
              value={percent}
              aria-label={labels.dimmer}
              aria-valuetext={`${percent}%`}
              onChange={(event) => onDim(Number(event.currentTarget.value) / 100)}
              className="h-5 w-full cursor-pointer rounded-full outline-none [accent-color:var(--lamp-accent)] focus-visible:ring-2 focus-visible:ring-[#D4AF5A]"
            />
          </div>

          {renderDetailAction && <div className="pt-1">{renderDetailAction(item, dismiss)}</div>}
        </div>
      </div>
    </div>,
    document.body
  );
}

export default PendantLampRail;

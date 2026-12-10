"use client";

import * as React from "react";
import { createPortal } from "react-dom";

export interface PendantLamp {
  id: string;
  /** Accessible name, caption and detail title. */
  name: string;
  description?: string;
  /** Switched-off photo: a transparent cut-out on a 2:3 portrait canvas whose cord starts at the top edge. Every lamp in a set should share the same canvas and scale. */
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
  heading?: React.ReactNode;
  subheading?: string;
  /** Optional top-right or inline control inside the hero header (e.g. gallery lighting switch). */
  headerControl?: React.ReactNode;
  /** Shown under the track while no lamp is lit. */
  caption?: string;
  /** Call to action rendered under the caption. */
  action?: React.ReactNode;
  /** Secondary quick action tied to the currently lit pendant (e.g. quick Add to Bag). */
  renderQuickAction?: (item: PendantLamp) => React.ReactNode;
  /** Lights the pendants one by one until the visitor interacts. */
  autoplay?: boolean;
  /** Milliseconds each pendant stays lit during autoplay. */
  interval?: number;
  /** Controlled lit pendant. Leave undefined to let the component keep its own state. */
  active?: number | null;
  onActiveChange?: (index: number | null) => void;
  onOpenChange?: (index: number | null) => void;
  labels?: PendantLampRailLabels;
  /** Renders the stage on a deep obsidian surface vs bright architectural chalk surface. */
  darkSurface?: boolean;
  /** Optional custom action rendered inside the lifted detail dialog. */
  renderDetailAction?: (item: PendantLamp, close: () => void) => React.ReactNode;
}

const ASPECT = 2 / 3;
const MAX_H = 232;
const MIN_WIDE_H = 118;
const CAROUSEL_H = 248;
const FIT = 1.08;
const SPREAD = 1.48;
const SHADE = 0.88;
const CORD = 0.62;
const CORD_W = 0.02;
const BAND_H = 0.0055;
const SHADE_TOP = 0.34;
const MOUTH = 0.78;
const REACH = 0.56;
const METRES = 0.52;
const GRAVITY = 9.8;
const DAMPING = 1.85;
const COUPLING = 0.16;
const MAX_SWING = 15;
const AMBIENT = 0.16;
const FADE = 0.09;
const SWAY = 26;
const NUDGE = 15;
const RAD = Math.PI / 180;
const DEG = 180 / Math.PI;
const DEFAULT_LABELS: PendantLampRailLabels = {
  close: "Cerrar",
  dimmer: "Intensidad de luz",
  open: "Inspeccionar luz",
};

const THEME_DAY =
  "[--lamp-glow:#EBC974] [--lamp-accent:#A88435] [--beam-k:0.46] [--bloom-k:0.24] [--shadow-k:0.15] [--blend:multiply]";

const THEME_NIGHT =
  "[--lamp-glow:#F2D27D] [--lamp-accent:#DFBC66] [--beam-k:0.62] [--bloom-k:0.65] [--shadow-k:0.45] [--blend:screen]";

const METAL_DAY_X =
  "linear-gradient(to right, #D8D4CB, #A7A196 55%, #757067)";
const TRACK_DAY_BG =
  "linear-gradient(to bottom, #DFDCD4 0%, #FFFFFF 18%, #C9C4BA 42%, #9A948A 74%, #6D685F 100%)";

const METAL_NIGHT_X =
  "linear-gradient(to right, #9A8B70, #6B5D44 55%, #3C3425)";
const TRACK_NIGHT_BG =
  "linear-gradient(to bottom, #9F8B66 0%, #D9C49B 18%, #776545 45%, #4A3E2A 76%, #241E14 100%)";

const BRUSHED =
  "repeating-linear-gradient(90deg, transparent 0 2px, color-mix(in oklab, white 38%, transparent) 2px 3px, transparent 3px 7px)";
const CORD_BG =
  "linear-gradient(to right, rgba(168,136,74,0.45), rgba(235,204,126,0.92) 50%, rgba(132,102,48,0.45))";
const BEAM_GLOW = "color-mix(in oklab, var(--lamp-glow) 68%, transparent)";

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
  const track = Math.round(clamp(h * 0.04, 6, 10));
  const trackTop = 8;
  const adapter = Math.round(clamp(h * 0.065, 8, 14));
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
    height: Math.round(pivot + lowest + h * 0.08),
    inset,
    min: inset + foot / 2,
    max: width - inset - foot / 2,
    poolW: w * 2.1,
    poolH: h * 0.85,
    beamW: w * 2.6,
    cordW: Math.max(1.2, w * CORD_W),
  };
}

function restTargets(g: Geometry, count: number, front: number | null, swipe: number) {
  if (g.carousel) {
    const gap = g.w * 1.1;
    const centre = front ?? 0;
    return Array.from({ length: count }, (_, i) => g.width / 2 + (i - centre) * gap + swipe);
  }
  const edge = Math.max(20, g.w * 0.32);
  const spacing = clamp((g.width - edge * 2) / Math.max(1, count), g.foot * 1.06, g.w * SPREAD);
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
  headerControl,
  caption,
  action,
  renderQuickAction,
  autoplay = false,
  interval = 2800,
  active: activeProp,
  onActiveChange,
  onOpenChange,
  labels = DEFAULT_LABELS,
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
  const beams = React.useRef<(HTMLSpanElement | null)[]>([]);
  const sim = React.useRef(emptySim());
  const [size, setSize] = React.useState({ width: 0, h: 190, carousel: false });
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
  const themeVars = darkSurface ? THEME_NIGHT : THEME_DAY;
  const trackBg = darkSurface ? TRACK_NIGHT_BG : TRACK_DAY_BG;
  const metalX = darkSurface ? METAL_NIGHT_X : METAL_DAY_X;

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
          (carousel ? Math.min(CAROUSEL_H, Math.max(185, width * 0.56)) : Math.min(MAX_H, Math.max(96, fit))) * 10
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
    const memo = painted.current[i] ?? (painted.current[i] = []);
    const put = (k: number, el: HTMLElement | null | undefined, prop: string, value: string) => {
      if (!el || memo[k] === value) return;
      memo[k] = value;
      el.style.setProperty(prop, value);
    };
    const beam = beams.current[i];
    put(0, slot, "transform", `translate3d(${(x - g.w / 2).toFixed(2)}px,0,0)`);
    put(1, slot, "--lit", lit);
    put(2, pendulums.current[i], "transform", `rotate(${swing.toFixed(3)}deg)`);
    put(3, beam, "transform", `translate3d(${(x - g.beamW / 2).toFixed(2)}px,0,0) rotate(${swing.toFixed(3)}deg)`);
    put(4, beam, "--lit", lit);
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
      active === null ? 950 : interval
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
      choose(hit, clamp(-hover.current.v * 18, -24, 24));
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
  const adapterW = Math.round(clamp(geo.w * 0.16, 12, 22));

  return (
    <section
      {...rest}
      data-slot="pendant-lamp-rail"
      data-mode={size.carousel ? "carousel" : "rail"}
      data-active={active ?? ""}
      aria-roledescription="riel iluminado interactivo"
      className={`relative isolate w-full overflow-hidden transition-colors duration-500 ${
        darkSurface ? "bg-[#0B0A09] text-[#F5F2EB]" : "bg-[#F7F6F2] text-[#141311]"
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
      {/* Subtle architectural gallery ambient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-500"
        style={{
          background: darkSurface
            ? "radial-gradient(64% 52% at 50% 42%, rgba(232, 200, 118, 0.09), transparent 72%)"
            : "radial-gradient(70% 56% at 50% 34%, rgba(255, 255, 255, 0.9), rgba(242, 238, 229, 0.35) 68%, transparent)",
        }}
      />

      {/* Editorial Header Row */}
      {(eyebrow || heading || subheading || headerControl) && (
        <header className="relative z-10 mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-12 lg:px-8">
          <div className="flex flex-col items-center gap-2.5 text-center sm:gap-4">
            <div className="flex flex-wrap items-center justify-center gap-3">
              {eyebrow && (
                <p
                  className={`text-[11px] font-medium tracking-[0.08em] sm:text-xs ${
                    darkSurface ? "text-[#CBB788]" : "text-[#6E685E]"
                  }`}
                >
                  {eyebrow}
                </p>
              )}
            </div>

            {heading && (
              <h1 className="max-w-3xl text-balance font-sans text-[1.95rem] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
                {heading}
              </h1>
            )}

            {subheading && (
              <p
                className={`max-w-[46ch] text-balance text-xs leading-relaxed sm:max-w-[54ch] sm:text-[15px] ${
                  darkSurface ? "text-[#B5AEA0]" : "text-[#5C574E]"
                }`}
              >
                {subheading}
              </p>
            )}

            {headerControl && <div className="pt-0.5 sm:pt-1">{headerControl}</div>}
          </div>
        </header>
      )}

      {/* Physics-driven hanging PNG stage */}
      <div
        ref={stageRef}
        data-stage
        role="group"
        aria-label="Galería interactiva de joyería suspendida"
        className="relative mx-auto mt-3 w-full max-w-6xl touch-pan-y select-none sm:mt-6"
        style={{ height: geo.height, overflowX: "clip" }}
        onPointerMove={onPointerMove}
        onPointerDown={onPointerDown}
        onPointerUp={(event) => finishPointer(event, false)}
        onPointerCancel={(event) => finishPointer(event, true)}
        onKeyDown={onKeyDown}
      >
        {/* Single volumetric triangular light beam per piece */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{ visibility: size.width ? undefined : "hidden" }}
        >
          {items.map((item, i) => {
            const cord = geo.cords[i] ?? 0;
            const apex = cord + geo.h * 0.16;
            const hidden = lifted === i ? "hidden" : undefined;
            return (
              <span
                key={item.id}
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
                  WebkitMaskImage: `linear-gradient(to bottom, transparent ${(cord + geo.h * 0.24).toFixed(
                    1
                  )}px, black ${(cord + geo.h * 0.5).toFixed(1)}px, black ${(cord + geo.h * 0.96).toFixed(
                    1
                  )}px, transparent)`,
                  maskImage: `linear-gradient(to bottom, transparent ${(cord + geo.h * 0.24).toFixed(
                    1
                  )}px, black ${(cord + geo.h * 0.5).toFixed(1)}px, black ${(cord + geo.h * 0.96).toFixed(
                    1
                  )}px, transparent)`,
                  ["--lamp-glow" as string]: item.glow,
                }}
              />
            );
          })}
        </div>

        {/* Sleek brushed metallic architectural track */}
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
            className={`absolute inset-x-0 h-3 rounded-full blur-[5px] ${
              darkSurface ? "bg-black/60" : "bg-[#171614]/12"
            }`}
            style={{ top: geo.track + 1 }}
          />
          <div
            className="absolute inset-0 rounded-[3px]"
            style={{
              background: trackBg,
              boxShadow: darkSurface
                ? "0 1px 0 rgba(255,244,214,0.18)"
                : "0 1px 0 rgba(20,19,17,0.12)",
            }}
          />
          <div
            className="absolute inset-0 rounded-[3px] opacity-40 mix-blend-overlay"
            style={{ background: BRUSHED }}
          />
          <div className="absolute inset-x-1 bottom-[18%] h-px bg-black/30" />
          {!geo.carousel &&
            [0, 1].map((side) => (
              <div
                key={side}
                className="absolute top-1/2 -translate-y-1/2 rounded-[3px]"
                style={{
                  [side ? "right" : "left"]: -2,
                  width: Math.max(10, geo.track * 1.3),
                  height: geo.track * 1.9,
                  background: metalX,
                  boxShadow: "0 3px 6px rgba(0,0,0,0.18)",
                }}
              >
                <span className="absolute left-1/2 top-1/2 size-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/30" />
              </div>
            ))}
        </div>

        {/* Hanging transparent PNG jewelry pieces */}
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
              className="group absolute left-0 cursor-grab active:cursor-grabbing outline-none"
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
                  background: metalX,
                  boxShadow: "0 2px 4px rgba(0,0,0,0.18)",
                }}
              >
                <span className="absolute inset-x-[18%] top-[30%] h-px bg-white/50" />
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
                    width: Math.max(3, geo.cordW * 2.1),
                    height: Math.max(3, geo.adapter * 0.42),
                    background: metalX,
                  }}
                />
                <span
                  aria-hidden="true"
                  data-cord
                  className="absolute inset-x-0 top-0 overflow-hidden"
                  style={{ height: cord }}
                >
                  {failed[i] ? (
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
                  <LampPhoto item={item} failed={!!failed[i]} onFail={() => markFailed(i)} shadow />
                  <span
                    aria-hidden="true"
                    data-focus-ring
                    className="absolute rounded-3xl opacity-0 ring-2 ring-[#B08B3E] ring-offset-2 ring-offset-transparent transition-opacity group-focus-visible:opacity-100 motion-reduce:transition-none"
                    style={{
                      left: "12%",
                      right: "12%",
                      top: "36%",
                      bottom: "6%",
                    }}
                  />
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Mobile carousel controls: 44px touch targets + Prev/Next navigation */}
      {size.carousel && count > 1 && (
        <div className="relative z-10 mt-1 flex items-center justify-center gap-2 px-4">
          <button
            type="button"
            aria-label="Pieza anterior"
            onClick={() => {
              stop();
              choose(((carouselIndex ?? 0) - 1 + count) % count);
            }}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-[transform,background-color,border-color] duration-150 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B08B3E] ${
              darkSurface
                ? "border-white/15 bg-white/5 text-[#EFE9DC] hover:bg-white/10"
                : "border-[#DDD7CA] bg-white/80 text-[#141311] hover:bg-white"
            }`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10 3.5L5.5 8L10 12.5" />
            </svg>
          </button>

          <div role="tablist" aria-label="Seleccionar pieza del riel" className="flex items-center">
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                data-dot={i}
                aria-label={item.name}
                aria-selected={carouselIndex === i}
                onClick={() => {
                  stop();
                  choose(i);
                }}
                className="group flex h-11 items-center justify-center px-1.5 outline-none focus-visible:ring-2 focus-visible:ring-[#B08B3E]"
              >
                <span
                  className={`block h-1.5 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none ${
                    carouselIndex === i
                      ? "w-6 bg-[var(--lamp-accent)]"
                      : darkSurface
                      ? "w-1.5 bg-white/30 group-hover:bg-white/55"
                      : "w-1.5 bg-[#141311]/22 group-hover:bg-[#141311]/45"
                  }`}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            aria-label="Siguiente pieza"
            onClick={() => {
              stop();
              choose(((carouselIndex ?? 0) + 1) % count);
            }}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-[transform,background-color,border-color] duration-150 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B08B3E] ${
              darkSurface
                ? "border-white/15 bg-white/5 text-[#EFE9DC] hover:bg-white/10"
                : "border-[#DDD7CA] bg-white/80 text-[#141311] hover:bg-white"
            }`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 3.5L10.5 8L6 12.5" />
            </svg>
          </button>
        </div>
      )}

      {/* Interactive Caption & Tactile Control Dock */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-4 px-4 pb-12 pt-3 text-center sm:px-6 sm:pb-16">
        <div id={`${uid}-caption`} aria-live="polite" className="min-h-[4.25rem]">
          <p className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
            {litIndex !== null && (
              <span
                className={`font-mono text-xs tabular-nums ${
                  darkSurface ? "text-[#9A9283]" : "text-[#8A8377]"
                }`}
              >
                {String(litIndex + 1).padStart(2, "0")}/{String(count).padStart(2, "0")}
              </span>
            )}
            <span className="font-sans text-base font-semibold tracking-tight sm:text-lg">
              {current ? current.name : caption}
            </span>
            {current?.tag && (
              <>
                <span aria-hidden="true" className={darkSurface ? "text-[#6D6659]" : "text-[#B5AEA0]"}>
                  ·
                </span>
                <span
                  className={`font-mono text-sm font-medium tabular-nums ${
                    darkSurface ? "text-[#E6C574]" : "text-[#8A6722]"
                  }`}
                >
                  {current.tag}
                </span>
              </>
            )}
          </p>
          {current?.description ? (
            <p
              className={`mx-auto mt-1.5 max-w-[50ch] text-balance text-xs leading-relaxed sm:text-sm ${
                darkSurface ? "text-[#ADA596]" : "text-[#615B52]"
              }`}
            >
              {current.description}
            </p>
          ) : (
            !current && (
              <p className={`mx-auto mt-1 text-xs ${darkSurface ? "text-[#8A8275]" : "text-[#7A7469]"}`}>
                Desliza el cursor, arrastra una cadena para balancearla o haz clic para inspeccionar su brillo.
              </p>
            )
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {current && renderQuickAction ? renderQuickAction(current) : action}
          {current && litIndex !== null && (
            <button
              type="button"
              data-open
              onClick={() => open(litIndex)}
              aria-label={`${labels.open}: ${current.name}`}
              className={`inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-medium outline-none transition-[transform,background-color,border-color,color] duration-150 active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-[#B08B3E] motion-reduce:transition-none ${
                darkSurface
                  ? "border-white/15 bg-white/5 text-[#EFE9DC] hover:border-[#DFBC66]/60 hover:bg-white/10"
                  : "border-[#D8D3C8] bg-white text-[#171614] hover:border-[#171614] hover:bg-[#FAF9F6]"
              }`}
            >
              <span>{labels.open}</span>
            </button>
          )}
          {current && renderQuickAction && action}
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
  const className =
    "pointer-events-none absolute inset-x-0 top-0 w-full max-w-none select-none object-contain object-top";
  const style = {
    height,
    transformOrigin: "50% 0",
    transform: `translateY(${shift}) scaleY(${(-stretch).toFixed(2)})`,
  };
  return (
    <>
      <img
        src={item.image}
        alt=""
        draggable={false}
        referrerPolicy="no-referrer"
        className={className}
        style={style}
        onError={hide}
      />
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
}: {
  item: PendantLamp;
  failed: boolean;
  onFail: () => void;
  shadow: boolean;
}) {
  if (failed) return <LampArt shape={shapeOf(item)} />;
  const hide = (event: { currentTarget: HTMLImageElement }) => {
    event.currentTarget.style.display = "none";
  };
  const photo = "pointer-events-none absolute inset-0 size-full select-none object-contain object-top";
  const mask = `url("${item.image}") top center / contain no-repeat`;
  return (
    <>
      {shadow && (
        <span
          aria-hidden="true"
          data-shadow
          className="pointer-events-none absolute inset-0 bg-[#1B1814] blur-[4px]"
          style={{
            opacity: "var(--shadow-k)",
            transform: "translate(5%, 3%)",
            clipPath: "inset(34% 0 0 0)",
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
            filter: "blur(var(--bloom-r, 10px)) saturate(1.35) brightness(1.12)",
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
        style={{ fill: "#B59348" }}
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
  const themeVars = darkSurface ? THEME_NIGHT : THEME_DAY;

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
      className={`fixed inset-0 z-50 flex items-start justify-center overflow-y-auto overflow-x-hidden px-4 pb-10 pt-16 sm:items-center sm:p-6 ${
        darkSurface ? "text-[#F5F2EB]" : "text-[#141311]"
      } ${themeVars}`}
      onKeyDown={onKeyDown}
    >
      <div
        aria-hidden="true"
        className={`fixed inset-0 backdrop-blur-xl transition-opacity duration-300 motion-reduce:transition-none ${
          darkSurface ? "bg-[#0B0A09]/92" : "bg-[#F7F6F2]/94"
        } ${shown ? "opacity-100" : "opacity-0"}`}
        onClick={dismiss}
      />
      <button
        type="button"
        onClick={dismiss}
        className={`fixed right-4 top-4 z-20 inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium tracking-wide outline-none backdrop-blur-md transition-[opacity,color,background-color] duration-300 active:scale-95 focus-visible:ring-2 focus-visible:ring-[#B08B3E] motion-reduce:transition-none sm:right-5 sm:top-5 ${
          darkSurface
            ? "border-white/15 bg-[#141210]/85 text-[#F5F1E8] hover:bg-[#1F1C18]"
            : "border-[#DDD7CA] bg-white/90 text-[#141311] hover:bg-white"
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

      <div className="relative z-10 my-auto grid w-full max-w-4xl items-center gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] sm:gap-12">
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
            className="relative aspect-[2/3] h-[min(36vh,280px)] origin-top sm:h-[min(64vh,470px)]"
          >
            {failed ? (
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
              data-detail-beam
              className="pointer-events-none absolute [mix-blend-mode:var(--blend)]"
              style={{
                left: "-100%",
                width: "300%",
                top: "24%",
                height: "150%",
                opacity: "calc(var(--dim) * var(--beam-k))",
                background: `conic-gradient(from 144deg at 50% 0%, transparent 0deg, ${BEAM_GLOW} 22deg, ${BEAM_GLOW} 50deg, transparent 72deg)`,
                WebkitMaskImage: "linear-gradient(to bottom, transparent 20%, black 42%, black 66%, transparent)",
                maskImage: "linear-gradient(to bottom, transparent 20%, black 42%, black 66%, transparent)",
              }}
            />
            <div ref={swayRef} className="absolute inset-0 origin-top" style={{ ["--bloom-r" as string]: "16px" }}>
              <LampPhoto item={item} failed={failed} onFail={onFail} shadow={!darkSurface} />
            </div>
          </div>
        </div>

        <div
          className={`flex flex-col gap-5 text-center transition-[opacity,transform] delay-150 duration-500 motion-reduce:transition-none sm:text-left ${
            shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
          }`}
        >
          <p className={`font-mono text-xs tracking-[0.2em] ${darkSurface ? "text-[#9A9283]" : "text-[#7A7469]"}`}>
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </p>
          <div className="flex flex-col gap-2">
            <h3 id={titleId} className="font-sans text-2xl font-semibold tracking-tight sm:text-3xl">
              {item.name}
            </h3>
            {item.tag && (
              <p className={`font-mono text-base font-medium tabular-nums ${darkSurface ? "text-[#E6C574]" : "text-[#8A6722]"}`}>
                {item.tag} COP
              </p>
            )}
            {item.description && (
              <p className={`text-sm leading-relaxed ${darkSurface ? "text-[#B5AEA0]" : "text-[#5C574E]"}`}>
                {item.description}
              </p>
            )}
          </div>

          {item.details && item.details.length > 0 && (
            <p className={`text-xs leading-relaxed ${darkSurface ? "text-[#9A9283]" : "text-[#736C62]"}`}>
              {item.details.join(" · ")}
            </p>
          )}

          <div
            className={`flex flex-col gap-2.5 rounded-xl border p-4 text-left ${
              darkSurface
                ? "border-white/10 bg-[#141210]"
                : "border-[#E3DFD5] bg-white"
            }`}
          >
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor={rangeId}
                className={darkSurface ? "font-medium text-[#D6C296]" : "font-medium text-[#5C574E]"}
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
              className="h-5 w-full cursor-pointer rounded-full outline-none [accent-color:var(--lamp-accent)] focus-visible:ring-2 focus-visible:ring-[#B08B3E]"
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

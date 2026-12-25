import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {Bg, Cap, FontFaces, Txt, Theme, altTheme, ez, E_OUT, E_IO, makeTheme, H, W} from './lib';
import {VIS} from './visuals';

export type TextSpec = {s: string; at: number; x?: number; y: number; w?: number; size?: number; align?: 'left' | 'center' | 'right'; mode?: 'kata' | 'fade'; weight?: number; serif?: boolean; color?: 'accent' | 'ink2'; hide?: number; from?: 'up' | 'down' | 'left' | 'right'};
export type SceneSpec = {t0: number; t1: number; enter?: 'up' | 'left' | 'right' | 'down' | 'fade'; tone?: 'base' | 'alt'; v: string; vp?: any; texts?: TextSpec[]; cap?: {s: string; at: number; y?: number; align?: 'left' | 'center' | 'right'; x?: number; w?: number}; ornament?: string; sfx?: {t: number; k: string; g?: number}[]};
export type Plan = {id: string; tema: string; nada: string; dur: number; scenes: SceneSpec[]};

const ENTER = 0.34;
export const OV = 0.36;

const SceneView: React.FC<{sc: SceneSpec; base: Theme; first: boolean}> = ({sc, base, first}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const T = sc.tone === 'alt' ? altTheme(base) : base;
  const kind = first ? 'fade' : sc.enter || 'up';
  const p = ez(t, 0, kind === 'fade' ? 0.22 : ENTER, kind === 'fade' ? E_IO : E_OUT);
  const style: React.CSSProperties = {};
  if (kind === 'fade') style.opacity = p;
  if (kind === 'up') style.translate = `0 ${H * (1 - p)}px`;
  if (kind === 'down') style.translate = `0 ${-H * (1 - p)}px`;
  if (kind === 'left') style.translate = `${W * (1 - p)}px 0`;
  if (kind === 'right') style.translate = `${-W * (1 - p)}px 0`;
  const Vis = VIS[sc.v];
  const L = (abs: number) => abs - sc.t0;
  return (
    <AbsoluteFill style={{...style, boxShadow: !first && kind !== 'fade' ? '0 0 80px rgba(0,0,0,0.35)' : undefined, overflow: 'hidden'}}>
      <Bg T={T} ornament={sc.ornament} />
      {Vis ? <Vis t={t} T={T} p={sc.vp || {}} L={L} /> : null}
      {(sc.texts || []).map((x, i, arr) => {
        // teks berikutnya di posisi yang sama menggantikan teks ini: hilangkan lebih dulu supaya tidak numpuk
        const nx = arr.slice(i + 1).find((z) => Math.abs((z.y ?? 0) - (x.y ?? 0)) < 40 && z.at > x.at);
        const hd = nx ? Math.min(x.hide ?? 1e9, Math.max(x.at + 0.6, nx.at - 0.32)) : x.hide;
        return (
        <Txt key={i} T={T} t={t} s={x.s} at={L(x.at)} x={x.x} y={x.y} w={x.w} size={x.size} align={x.align} mode={x.mode} weight={x.weight} serif={x.serif} hide={hd != null ? L(hd) : undefined} from={x.from}
          color={x.color === 'accent' ? T.accent : x.color === 'ink2' ? T.ink2 : undefined} />
        );
      })}
      {sc.cap ? <Cap T={T} t={t} s={sc.cap.s} at={L(sc.cap.at)} y={sc.cap.y} align={sc.cap.align} x={sc.cap.x} w={sc.cap.w} /> : null}
    </AbsoluteFill>
  );
};

export const Reel: React.FC<{plan: Plan}> = ({plan}) => {
  const {fps} = useVideoConfig();
  const base = makeTheme(plan.tema, plan.nada);
  return (
    <AbsoluteFill style={{background: base.bg}}>
      <FontFaces />
      {plan.scenes.map((sc, i) => {
        const from = Math.round(sc.t0 * fps);
        const end = i < plan.scenes.length - 1 ? Math.round(sc.t1 * fps) + Math.round(OV * fps) : Math.round(plan.dur * fps);
        return (
          <Sequence key={i} from={from} durationInFrames={Math.max(1, end - from)} layout="none">
            <SceneView sc={sc} base={base} first={i === 0} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

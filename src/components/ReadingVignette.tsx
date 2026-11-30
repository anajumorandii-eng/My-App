import { useId, type ReactNode } from 'react';
import type { ReadingSubjectKey } from '../lib/readingIdentity';

/**
 * Vinheta da capa da Leitura Crivo, uma por matéria.
 *
 * Desenhada em SVG, e não em raster, pela mesma razão das pranchas do Visual:
 * a imagem acompanha o tema da página (marfim, sálvia, noturno) porque lê as
 * variáveis de cor da leitura, e a aguada sai na cor de destaque da matéria.
 * É decoração (aria-hidden), não diagrama: nenhuma traz texto, número ou
 * fórmula que pudesse ser lido como conteúdo.
 *
 * Literatura mantém a arte em aquarela aprovada (`/reading/literature.png`), e
 * a leitura sem matéria mantém o caderno neutro (`/reading/notebook.png`).
 */
const ink = 'var(--ink)', accent = 'var(--wine)', gold = 'var(--gold)', line = 'var(--line)';
const thin = { fill: 'none', stroke: ink, strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
const bold = { ...thin, stroke: accent, strokeWidth: 2.4 };

function Wash({ cx, cy, rx, ry, filter, color = accent, opacity = 0.16 }: { cx: number; cy: number; rx: number; ry: number; filter: string; color?: string; opacity?: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={color} opacity={opacity} filter={`url(#${filter})`} />;
}

const SCENES: Record<Exclude<ReadingSubjectKey, 'literatura'>, (blur: string) => ReactNode> = {
  matematica: blur => <>
    <Wash cx={250} cy={128} rx={140} ry={70} filter={blur} />
    {[0, 1, 2, 3, 4, 5, 6].map(i => <path key={i} d={`M${130 + i * 36} 40v170`} stroke={line} strokeWidth="1" />)}
    {[0, 1, 2, 3, 4].map(i => <path key={i} d={`M120 ${52 + i * 36}h250`} stroke={line} strokeWidth="1" />)}
    <path d="M120 196h250M148 210V40" {...thin} />
    <path d="M160 70Q245 250 330 70" {...bold} />
    <circle cx="245" cy="160" r="4" fill={accent} />
    <path d="M60 196l34-128 34 128M94 68v-14" {...thin} strokeWidth={2} />
    <circle cx="94" cy="68" r="6" {...thin} />
    <path d="M71 150a40 40 0 0 1 46 0" {...thin} stroke={gold} />
  </>,
  fisica: blur => <>
    <Wash cx={210} cy={120} rx={150} ry={60} filter={blur} />
    <path d="M30 120h360" {...thin} strokeDasharray="5 6" />
    <path d="M200 42q34 78 0 156q-34-78 0-156z" {...thin} fill="var(--paper)" />
    {[-44, 0, 44].map(y => <path key={y} d={`M44 ${120 + y}h156L320 120`} {...bold} strokeWidth={y ? 2 : 2.4} />)}
    <circle cx="320" cy="120" r="5" fill={accent} />
    <path d="M320 120l60 -16M320 120l60 16" {...bold} strokeWidth={1.4} opacity={0.6} />
    <path d="M60 210q15-14 30 0t30 0 30 0 30 0" {...thin} stroke={gold} />
  </>,
  quimica: blur => <>
    <Wash cx={190} cy={160} rx={110} ry={58} filter={blur} />
    <path d="M168 40h44M176 40v58q-66 22-56 82q12 36 70 36t70-36q10-60-56-82V40" {...thin} />
    <path d="M128 168q62-16 124 0q-4 34-62 42q-58-8-62-42z" fill={accent} opacity={0.32} />
    <path d="M128 168q62-16 124 0" {...bold} />
    {[[176, 150, 5], [200, 132, 4], [214, 112, 3], [188, 118, 2.5]].map(([x, y, r]) => <circle key={`${x}${y}`} cx={x} cy={y} r={r} {...thin} stroke={accent} />)}
    <path d="M318 70l34 20v40l-34 20-34-20V90z" {...thin} />
    <path d="M318 82l24 14v28l-24 14-24-14V96z" {...thin} stroke={gold} strokeWidth={1.2} />
    <path d="M352 90l30-16M284 130l-28 16" {...thin} />
  </>,
  biologia: blur => <>
    <Wash cx={170} cy={124} rx={130} ry={74} filter={blur} />
    <path d="M70 196Q90 70 250 46Q246 170 70 196z" {...thin} fill="var(--paper)" />
    <path d="M70 196Q150 120 250 46" {...bold} />
    {[[110, 160, 96, 120], [140, 128, 128, 86], [172, 100, 172, 66], [126, 146, 170, 150], [160, 116, 206, 120], [192, 88, 230, 88]].map(([x1, y1, x2, y2]) => <path key={`${x1}${y1}`} d={`M${x1} ${y1}Q${(x1 + x2) / 2 + 6} ${(y1 + y2) / 2} ${x2} ${y2}`} {...thin} strokeWidth={1.1} />)}
    <path d="M310 40q50 25 0 50t0 50 0 50" {...bold} />
    <path d="M350 40q-50 25 0 50t0 50 0 50" {...thin} />
    {[54, 78, 104, 128, 154, 178].map(y => <path key={y} d={`M${y % 50 < 25 ? 318 : 322} ${y}h${y % 50 < 25 ? 24 : 16}`} stroke={gold} strokeWidth="1.6" />)}
  </>,
  historia: blur => <>
    <Wash cx={200} cy={150} rx={150} ry={60} filter={blur} />
    <path d="M86 210h92M92 200h80M100 60h64M94 50h76" {...thin} />
    <path d="M104 60v140M160 60v140" {...thin} />
    {[118, 132, 146].map(x => <path key={x} d={`M${x} 64v132`} {...thin} strokeWidth={1} />)}
    <path d="M150 60l14-22h18" {...thin} />
    <path d="M220 150q0-20 20-20h110q20 0 20 20t-20 20H240q-20 0-20-20z" {...thin} fill="var(--paper)" />
    <path d="M232 132q-14 18 8 38M358 130q14 20-6 40" {...bold} />
    {[0, 1, 2].map(i => <path key={i} d={`M256 ${144 + i * 9}h${84 - i * 18}`} stroke={line} strokeWidth="2" />)}
    <path d="M300 60h40M304 60q16 22 0 44h32q-16-22 0-44M304 104h32" {...thin} stroke={gold} />
  </>,
  geografia: blur => <>
    <Wash cx={200} cy={124} rx={160} ry={76} filter={blur} />
    {[0, 1, 2, 3].map(i => <path key={i} d={`M${120 - i * 22} ${124}q${40 + i * 20}-${58 + i * 14} ${110 + i * 30} -${20 + i * 6}t${60 + i * 12} ${60 + i * 8}q-${50 + i * 14} ${46 + i * 10} -${120 + i * 36} ${36 + i * 6}z`} {...thin} stroke={i ? ink : accent} strokeWidth={i ? 1.2 : 2.2} opacity={1 - i * 0.15} />)}
    <path d="M60 200q90-40 160-10t150-20" {...bold} strokeDasharray="7 7" />
    <circle cx="370" cy="170" r="5" fill={accent} />
    <circle cx="360" cy="62" r="24" {...thin} />
    <path d="M360 30v64M328 62h64" {...thin} strokeWidth={1} />
    <path d="M360 40l6 22-6 22-6-22z" fill={gold} />
  </>,
  filosofia: blur => <>
    <Wash cx={210} cy={150} rx={150} ry={60} filter={blur} />
    <path d="M210 48v150M170 210h80M184 198h52" {...thin} />
    <circle cx="210" cy="44" r="6" {...thin} />
    <path d="M100 78h220" {...thin} strokeWidth={2} />
    <path d="M110 78l-34 70M110 78l34 70M310 78l-34 58M310 78l34 58" {...thin} strokeWidth={1.1} />
    <path d="M70 148q40 26 80 0z" {...bold} fill="var(--paper)" />
    <path d="M270 136q40 26 80 0z" {...thin} fill="var(--paper)" />
    <circle cx="110" cy="138" r="7" fill={accent} opacity={0.7} />
    <path d="M300 128h18M306 122h8" stroke={gold} strokeWidth="3" />
  </>,
  sociologia: blur => <>
    <Wash cx={210} cy={124} rx={160} ry={72} filter={blur} />
    {[[120, 70, 210, 120], [210, 120, 300, 70], [210, 120, 140, 190], [210, 120, 290, 190], [120, 70, 140, 190], [300, 70, 290, 190], [300, 70, 380, 130], [120, 70, 40, 130]].map(([x1, y1, x2, y2]) => <path key={`${x1}${y1}${x2}${y2}`} d={`M${x1} ${y1}L${x2} ${y2}`} {...thin} strokeWidth={1.1} />)}
    {[[120, 70], [300, 70], [140, 190], [290, 190], [380, 130], [40, 130]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y - 8} r="7" {...thin} fill="var(--paper)" /><path d={`M${x - 11} ${y + 12}q11-16 22 0`} {...thin} /></g>)}
    <circle cx="210" cy="112" r="10" {...bold} fill="var(--paper)" />
    <path d="M194 140q16-22 32 0" {...bold} />
    <circle cx="210" cy="120" r="46" fill="none" stroke={gold} strokeWidth="1.2" strokeDasharray="3 6" />
  </>,
  redacao: blur => <>
    <Wash cx={180} cy={130} rx={140} ry={74} filter={blur} />
    <path d="M70 40h190v178H70z" {...thin} fill="var(--paper)" />
    <path d="M96 40v178" stroke={accent} strokeWidth="1.4" opacity={0.7} />
    {[66, 86, 106].map((y, i) => <path key={y} d={`M${i ? 106 : 120} ${y}h${i === 2 ? 110 : 140}`} stroke={line} strokeWidth="3" strokeLinecap="round" />)}
    {[138, 158, 178].map((y, i) => <path key={y} d={`M${i ? 106 : 120} ${y}h${i === 2 ? 70 : 140}`} stroke={line} strokeWidth="3" strokeLinecap="round" />)}
    <path d="M108 112v-4M108 184v-4" stroke={gold} strokeWidth="3" />
    <path d="M370 40L262 170l-8 26 24-12L386 56z" {...thin} fill="var(--paper)" />
    <path d="M262 170l16 14M370 40l16 16" {...bold} />
    <path d="M254 196q-30 10-48 4" {...bold} />
  </>,
  portugues: blur => <>
    <Wash cx={210} cy={130} rx={150} ry={70} filter={blur} />
    <path d="M210 52L130 112M210 52l80 60M130 112l-48 60M130 112l40 60M290 112l-40 60M290 112l52 60" {...thin} />
    <circle cx="210" cy="48" r="9" {...bold} fill="var(--paper)" />
    {[[130, 112], [290, 112]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="7" {...thin} fill="var(--paper)" />)}
    {[82, 170, 250, 342].map(x => <path key={x} d={`M${x - 26} 190h52`} stroke={line} strokeWidth="4" strokeLinecap="round" />)}
    <path d="M224 190h52" stroke={accent} strokeWidth="4" strokeLinecap="round" />
    <path d="M250 172v10" stroke={gold} strokeWidth="2" />
  </>,
  leitura: blur => <>
    <Wash cx={190} cy={124} rx={150} ry={72} filter={blur} />
    {[60, 84, 108, 132, 156, 180].map((y, i) => <path key={y} d={`M60 ${y}h${i === 5 ? 160 : 260}`} stroke={i === 3 ? accent : line} strokeWidth={i === 3 ? 4 : 3} strokeLinecap="round" opacity={i === 3 ? 0.55 : 1} />)}
    <circle cx="250" cy="122" r="44" {...thin} strokeWidth={2.2} fill="var(--paper)" fillOpacity={0.35} />
    <path d="M222 132h56" stroke={accent} strokeWidth="5" strokeLinecap="round" />
    <path d="M282 154l52 46" {...bold} strokeWidth={6} />
    <path d="M60 210l20-12" stroke={gold} strokeWidth="2" />
  </>,
  ingles: blur => <>
    <Wash cx={210} cy={120} rx={150} ry={70} filter={blur} />
    <path d="M70 50h170q14 0 14 14v66q0 14-14 14H130l-30 28v-28H70q-14 0-14-14V64q0-14 14-14z" {...thin} fill="var(--paper)" />
    <path d="M200 100h150q14 0 14 14v62q0 14-14 14h-20v26l-28-26H200q-14 0-14-14v-62q0-14 14-14z" {...bold} fill="var(--paper)" />
    {[76, 96, 116].map((y, i) => <path key={y} d={`M80 ${y}h${i === 2 ? 70 : 140}`} stroke={line} strokeWidth="3" strokeLinecap="round" />)}
    {[128, 148, 168].map((y, i) => <path key={y} d={`M210 ${y}h${i === 1 ? 70 : 128}`} stroke={i === 1 ? accent : line} strokeWidth="3" strokeLinecap="round" />)}
    <path d="M290 148l20 0" stroke={gold} strokeWidth="3" strokeLinecap="round" />
  </>,
  atualidades: blur => <>
    <Wash cx={210} cy={124} rx={150} ry={72} filter={blur} />
    <circle cx="140" cy="118" r="70" {...thin} fill="var(--paper)" />
    <path d="M70 118h140M140 48v140" {...thin} strokeWidth={1.1} />
    <path d="M140 48q-44 70 0 140M140 48q44 70 0 140M82 80h116M82 156h116" {...thin} strokeWidth={1.1} />
    <path d="M110 86q24 10 18 34t26 30" {...bold} />
    <circle cx="154" cy="150" r="5" fill={accent} />
    <path d="M240 60h130v150H240z" {...thin} fill="var(--paper)" />
    <path d="M254 80h102" stroke={accent} strokeWidth="6" strokeLinecap="round" />
    {[104, 120, 136, 152, 168, 184].map(y => <path key={y} d={`M254 ${y}h${y > 150 ? 46 : 102}`} stroke={line} strokeWidth="3" strokeLinecap="round" />)}
    <path d="M310 152h46v38h-46z" {...thin} stroke={gold} />
  </>,
};

export function ReadingVignette({ subject, className }: { subject: Exclude<ReadingSubjectKey, 'literatura'>; className?: string }) {
  const blur = `reading-wash-${useId().replace(/:/g, '')}`;
  return <svg className={className} viewBox="0 0 420 240" aria-hidden="true" focusable="false" data-reading-vignette={subject}>
    <defs><filter id={blur} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14" /></filter></defs>
    {SCENES[subject](blur)}
  </svg>;
}

const CYCLE_SECONDS = 7.2;

export const MOMENTS = [
  { id: 'filling', label: 'Enchimento', start: 0, sample: .22, description: 'A tricúspide e a mitral abrem. O sangue passa dos átrios aos ventrículos.' },
  { id: 'contraction', label: 'Contração', start: .37, sample: .44, description: 'Os ventrículos contraem. A pressão fecha a tricúspide e a mitral, e as valvas de saída ainda estão fechadas.' },
  { id: 'ejection', label: 'Ejeção', start: .49, sample: .65, description: 'As valvas de saída abrem. O ventrículo direito envia sangue ao tronco pulmonar e o esquerdo envia sangue à aorta.' },
  { id: 'relaxation', label: 'Relaxamento', start: .78, sample: .84, description: 'Os ventrículos relaxam. As valvas de saída voltam a fechar, impedindo que o sangue retorne das artérias.' },
] as const;

export type MomentId = typeof MOMENTS[number]['id'];

export function easeBetween(value: number, start: number, end: number) {
  const fraction = Math.max(0, Math.min(1, (value - start) / (end - start)));
  return fraction * fraction * (3 - 2 * fraction);
}

export function sampleCycle(position: number) {
  const time = position - Math.floor(position);
  const next = MOMENTS.findIndex(moment => time < moment.start);
  const index = next === -1 ? MOMENTS.length - 1 : next - 1;
  const moment = MOMENTS[index];
  const end = MOMENTS[index + 1]?.start ?? 1;
  const av = easeBetween(time, 0, .075) * (1 - easeBetween(time, .365, .41));
  const outlet = easeBetween(time, .49, .555) * (1 - easeBetween(time, .735, .79));
  return {
    moment,
    progress: (time - moment.start) / (end - moment.start),
    ventricular: easeBetween(time, .375, .72) * (1 - easeBetween(time, .78, .995)),
    atrial: easeBetween(time, .215, .3) * (1 - easeBetween(time, .32, .435)),
    av,
    outlet,
  };
}

export type CycleSample = ReturnType<typeof sampleCycle>;

export function cycleAt(elapsed: number, offset: number) {
  return sampleCycle(elapsed / CYCLE_SECONDS + offset);
}

export function seekCycle(elapsed: number, moment: MomentId) {
  return MOMENTS.find(item => item.id === moment)!.sample - elapsed / CYCLE_SECONDS;
}

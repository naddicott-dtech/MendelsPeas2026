import type { Seed } from './genetics';
import { coreSeeds, type Session } from './state';

export const originGroups = [
  ['original', 'Original seeds'],
  ['self', 'From self-pollination'],
  ['cross-1', 'From Cross 1'],
  ['cross-2', 'From Cross 2'],
  ['cross-3', 'From Cross 3'],
  ['custom', 'From your custom crosses'],
] as const;
export function seedOriginGroup(seed: Seed): string {
  if (coreSeeds().some(p => p.id === seed.id)) return 'original';
  return originGroupForCross(seed.crossId ?? '');
}
export function originGroupForCross(source: string): string {
  if (source.startsWith('self-')) return 'self';
  if (['cross-1','cross-2','cross-3'].includes(source)) return source;
  if (source.startsWith('custom-') || source.startsWith('explore-')) return 'custom';
  return 'other';
}
export function individualLabel(seed: Seed, s: Session): string {
  if (coreSeeds().some(p => p.id === seed.id)) return seed.origin;
  const experiment = seed.crossId ? s.experiments[seed.crossId] : undefined;
  const index = experiment?.offspring.findIndex(p => p.id === seed.id) ?? -1;
  return `${seed.origin} · seed ${index >= 0 ? index + 1 : s.savedSeeds.findIndex(p => p.id === seed.id)+1}`;
}
export function availableSeeds(s: Session): Seed[] {
  const all = [...coreSeeds(), ...s.savedSeeds.filter(p => !p.crossId?.startsWith('honors'))];
  return all.filter((p,i) => all.findIndex(other => other.id === p.id) === i);
}

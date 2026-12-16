import { inorganicCompounds, type CompoundEntry, type CompoundGroup, type CompoundProperty } from './inorganicCompounds';
import { organicCompounds } from './organicCompounds';

export type { CompoundEntry, CompoundGroup, CompoundProperty };

/** Every curated compound profile, organic and inorganic. */
export const compoundDatabase: CompoundEntry[] = [...inorganicCompounds, ...organicCompounds];

export const compoundCount = compoundDatabase.length;
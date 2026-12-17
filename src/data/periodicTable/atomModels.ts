export type AtomModelId = 'solid' | 'plum' | 'nuclear' | 'bohr' | 'quantum';

export interface AtomModelInfo {
  id: AtomModelId;
  short: string;
  name: string;
  year: string;
  scientist: string;
  summary: string;
  evidence: string;
  limitation: string;
}

export const atomModels: AtomModelInfo[] = [
  {
    id: 'solid',
    short: 'Solid sphere',
    name: 'Solid sphere model',
    year: '1803',
    scientist: 'John Dalton',
    summary:
      'An atom is a tiny, solid, indivisible ball. Atoms of the same element are identical, and atoms of different elements have different masses. Compounds form when atoms join in simple whole-number ratios.',
    evidence:
      'It explains the conservation of mass and the law of constant composition: in a reaction atoms only rearrange, they are never created or destroyed.',
    limitation:
      'It gives no account of charge, electrons or internal structure, so it cannot explain ions, electricity, cathode rays or radioactivity.',
  },
  {
    id: 'plum',
    short: 'Plum pudding',
    name: 'Plum pudding model',
    year: '1904',
    scientist: 'J. J. Thomson',
    summary:
      'The atom is a sphere of spread-out positive charge with tiny negative electrons studded through it, like plums in a pudding. The charges balance, so the atom is neutral overall.',
    evidence:
      'It explains cathode rays and ionisation — electrons can be pulled out of the positive body, leaving a positive ion behind.',
    limitation:
      'Rutherford\u2019s gold-foil experiment showed that a few alpha particles bounced straight back. A spread-out positive charge could never produce such a large deflection, so the positive charge must be concentrated.',
  },
  {
    id: 'nuclear',
    short: 'Nuclear',
    name: 'Nuclear model',
    year: '1911',
    scientist: 'Ernest Rutherford',
    summary:
      'Nearly all the mass and all of the positive charge sit in a tiny, dense nucleus. Electrons orbit in the vast empty space around it — the atom is mostly empty space.',
    evidence:
      'It explains the alpha-particle scattering pattern: most particles pass straight through the empty space, a few are deflected by the nucleus, and a very few bounce back.',
    limitation:
      'A circling electron is continuously accelerating, so classical physics says it must radiate energy and spiral into the nucleus. On this model every atom should collapse in a fraction of a second.',
  },
  {
    id: 'bohr',
    short: 'Bohr shells',
    name: 'Shell (Bohr) model',
    year: '1913',
    scientist: 'Niels Bohr',
    summary:
      'Electrons occupy fixed shells at set energy levels and do not radiate while they stay in a shell. They move between shells only by absorbing or emitting a photon of exactly the right energy.',
    evidence:
      'It explains line spectra, ionisation energies and the periodicity of the periodic table — the number of outer-shell electrons controls an element\u2019s chemistry.',
    limitation:
      'It is only accurate for hydrogen. Electrons do not follow neat circular paths, and the model cannot explain the fine detail of multi-electron spectra, nor bonding in molecules.',
  },
  {
    id: 'quantum',
    short: 'Electron cloud',
    name: 'Quantum / electron cloud model',
    year: '1926',
    scientist: 'Erwin Schr\u00f6dinger',
    summary:
      'Electrons occupy orbitals, which are probability maps. A darker or denser region means the electron is more likely to be found there — it is not travelling along that path.',
    evidence:
      'It explains orbital shapes, the s, p, d and f blocks of the periodic table, covalent bonding and the magnetic behaviour of transition metals.',
    limitation:
      'It can never say exactly where an electron is and how it is moving at the same time — Heisenberg\u2019s uncertainty principle forbids that, so only probabilities can be given.',
  },
];
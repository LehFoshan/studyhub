import type { Question } from '../questions';
import type { Lesson } from '../lessons';
import type { ExamQuestion } from '../examQuestions';
import type { ScienceUnit } from './types';
import { buildChapterQuestions, buildUnitQuestions } from './drills';
import { physicsUnits } from '../physics';
import { chemistryUnits } from '../chemistry';
import { biologyUnits } from '../biology';

export const scienceUnits: Record<string, ScienceUnit[]> = {
  physics: physicsUnits,
  chemistry: chemistryUnits,
  biology: biologyUnits,
};

// Flat question list per subject, grouped by unit so topic order matches the
// chapter order used for subtopics.
export function scienceQuestionBank(code: string): Question[] {
  const units = scienceUnits[code];
  if (!units) return [];
  return buildUnitQuestions(units).flatMap(({ unit, questions }) =>
    questions.map((q) => ({ ...q, topic: unit.title }))
  );
}

export type ScienceSubtopicDef = {
  title: string;
  questions: number[];
  notes: string[];
};

export function scienceSubtopics(code: string): Record<string, ScienceSubtopicDef[]> {
  const units = scienceUnits[code];
  if (!units) return {};
  return units.reduce((acc, unit) => {
    let offset = 0;
    acc[unit.title] = unit.chapters.map((chapter) => {
      const qs = buildChapterQuestions(unit.chapters, chapter);
      const def: ScienceSubtopicDef = {
        title: `Ch ${chapter.number}: ${chapter.title}`,
        questions: qs.map((_, i) => offset + i),
        notes: chapter.notes,
      };
      offset += qs.length;
      return def;
    });
    return acc;
  }, {} as Record<string, ScienceSubtopicDef[]>);
}

export function scienceLesson(code: string): Lesson | undefined {
  const units = scienceUnits[code];
  if (!units) return undefined;
  const titles: Record<string, { title: string; intro: string }> = {
    physics: {
      title: 'Physics',
      intro:
        'Physics is organised into four units: forces and motion, waves, electricity and magnetism, then thermal and nuclear physics. Each unit breaks into chapters, and every chapter has its own notes, a full 15-question quiz and a worked exam question.',
    },
    chemistry: {
      title: 'Chemistry',
      intro:
        'Chemistry is organised into four units: atomic structure and bonding, chemical reactions, quantitative chemistry and electrolysis, then organic chemistry and materials. Every chapter carries its own notes, a 15-question quiz and an exam-style question.',
    },
    biology: {
      title: 'Biology',
      intro:
        'Biology is organised into four units: cells and transport, human body systems, genetics and reproduction, then ecology and environment. Each chapter has focused notes, a full 15-question quiz and an exam-style question.',
    },
  };
  const meta = titles[code];
  return {
    code,
    title: meta.title,
    intro: meta.intro,
    sections: units.map((unit) => ({
      heading: unit.title,
      points: [unit.overview, ...unit.chapters.slice(0, 2).map((c) => `${c.title}: ${c.notes[0]}`)],
    })),
  };
}

const exams: Record<string, Record<string, ExamQuestion>> = {
  physics: {
    'Forces and Motion': {
      question:
        'A 1200 kg car accelerates uniformly from 8 m/s to 20 m/s in 6 s. (a) Calculate the acceleration. (b) Calculate the resultant force. (c) State what happens to the kinetic energy during braking.',
      marks: 5,
      scheme: [
        'a = (20 \u2212 8) \u00f7 6 = 2 m/s\u00b2.',
        'Uses F = ma.',
        'F = 1200 \u00d7 2 = 2400 N.',
        'Kinetic energy is transferred to thermal energy in the brakes and surroundings.',
        'Total energy is conserved but is no longer kinetic.',
      ],
    },
    'Waves, Light and Sound': {
      question:
        'A sound wave has a frequency of 250 Hz and a wavelength of 1.4 m. (a) Calculate its speed. (b) Explain why the sound cannot be heard on the Moon.',
      marks: 4,
      scheme: [
        'Uses v = f\u03bb.',
        'v = 250 \u00d7 1.4 = 350 m/s.',
        'Sound needs a medium to carry the vibration.',
        'There is no atmosphere on the Moon, so sound cannot travel.',
      ],
    },
    'Electricity and Magnetism': {
      question:
        'A 12 V battery is connected to a 4 \u03a9 and a 6 \u03a9 resistor in series. (a) Calculate the total resistance. (b) Calculate the current. (c) Calculate the potential difference across each resistor.',
      marks: 5,
      scheme: [
        'Total resistance = 4 + 6 = 10 \u03a9.',
        'I = V \u00f7 R = 12 \u00f7 10 = 1.2 A.',
        'Current is the same through both series resistors.',
        'P.d. across 4 \u03a9 = 1.2 \u00d7 4 = 4.8 V.',
        'P.d. across 6 \u03a9 = 1.2 \u00d7 6 = 7.2 V, and the two add to 12 V.',
      ],
    },
    'Thermal and Nuclear Physics': {
      question:
        'A radioactive sample has a half-life of 6 hours. Its initial activity is 800 Bq. (a) Calculate the activity after 18 hours. (b) Explain how the penetrating power of alpha and gamma radiation differs.',
      marks: 5,
      scheme: [
        '18 hours is three half-lives.',
        '800 \u00f7 2 \u00f7 2 \u00f7 2 = 100 Bq.',
        'Alpha is stopped by paper or a few centimetres of air.',
        'Gamma passes through most materials and needs thick lead or concrete.',
        'Alpha is the more ionising of the two.',
      ],
    },
  },
  chemistry: {
    'Atomic Structure and Bonding': {
      question:
        'Sodium has atomic number 11 and mass number 23. (a) State the number of protons, neutrons and electrons. (b) Write its electron arrangement. (c) Explain why sodium forms a 1+ ion.',
      marks: 5,
      scheme: [
        '11 protons.',
        '12 neutrons (23 \u2212 11).',
        '11 electrons in a neutral atom.',
        'Electron arrangement 2, 8, 1.',
        'Losing the single outer electron gives a stable full shell and a 1+ charge.',
      ],
    },
    'Chemical Reactions': {
      question:
        'Zinc reacts with dilute hydrochloric acid. (a) Write the word equation. (b) Write the balanced symbol equation. (c) Describe a test for the gas produced.',
      marks: 5,
      scheme: [
        'Zinc + hydrochloric acid \u2192 zinc chloride + hydrogen.',
        'Zn + 2HCl \u2192 ZnCl\u2082 + H\u2082.',
        'The equation is balanced, with equal atoms on each side.',
        'The gas is hydrogen.',
        'A lighted splint gives a squeaky pop.',
      ],
    },
    'Quantitative Chemistry and Electrolysis': {
      question:
        '24 g of magnesium reacts completely with oxygen to form magnesium oxide (M\u1d63 Mg = 24, O = 16). (a) Calculate the moles of magnesium. (b) State the moles of magnesium oxide formed. (c) Calculate the mass of magnesium oxide.',
      marks: 5,
      scheme: [
        'Moles of Mg = 24 \u00f7 24 = 1 mol.',
        'The equation 2Mg + O\u2082 \u2192 2MgO gives a 1 : 1 ratio.',
        'So 1 mol of MgO forms.',
        'M\u1d63 of MgO = 24 + 16 = 40.',
        'Mass = 1 \u00d7 40 = 40 g.',
      ],
    },
    'Organic Chemistry and Materials': {
      question:
        'Ethene (C\u2082H\u2084) is an alkene. (a) Explain why it is described as unsaturated. (b) Describe the test that distinguishes it from ethane. (c) Name the reaction that turns ethene into poly(ethene).',
      marks: 5,
      scheme: [
        'It contains a carbon\u2013carbon double bond.',
        'The double bond means it is not fully saturated with hydrogen.',
        'Add bromine water.',
        'Ethene decolourises bromine water; ethane does not.',
        'Addition polymerisation.',
      ],
    },
  },
  biology: {
    'Cells and Transport': {
      question:
        'A plant cell is placed in pure water. (a) Name the process by which water enters. (b) Explain what happens to the cell. (c) Describe one difference between this process and active transport.',
      marks: 5,
      scheme: [
        'Osmosis.',
        'Water moves from a high water concentration outside to a lower concentration inside.',
        'The cell becomes turgid as the vacuole fills and pushes against the cell wall.',
        'Active transport moves substances against a concentration gradient.',
        'Active transport requires energy from respiration; osmosis does not.',
      ],
    },
    'Human Body Systems': {
      question:
        'Explain how the small intestine is adapted for absorbing digested food, and describe the role of the large intestine.',
      marks: 5,
      scheme: [
        'Villi increase the surface area.',
        'Villi have thin walls, shortening the diffusion distance.',
        'A rich blood supply maintains a concentration gradient.',
        'Enzymes on the surface complete digestion.',
        'The large intestine absorbs remaining water to form faeces.',
      ],
    },
    'Genetics and Reproduction': {
      question:
        'Two heterozygous parents (Aa \u00d7 Aa) have children, where A is dominant. (a) Draw a genetic diagram. (b) State the expected phenotype ratio. (c) Explain why the offspring can differ from both parents.',
      marks: 5,
      scheme: [
        'Gametes A and a from each parent.',
        'Offspring genotypes AA, Aa, Aa, aa.',
        'Phenotype ratio 3 dominant : 1 recessive.',
        'Meiosis shuffles alleles into different gametes.',
        'Fertilisation combines them randomly, creating variation.',
      ],
    },
    'Ecology and Environment': {
      question:
        'Explain why the biomass of each trophic level decreases in a food chain, and describe one effect of deforestation on the carbon cycle.',
      marks: 5,
      scheme: [
        'Energy is transferred to the surroundings as heat at each level.',
        'Not all of an organism is eaten or digested, so energy is lost.',
        'Less energy remains for the next trophic level.',
        'Deforestation removes trees that absorb carbon dioxide.',
        'More carbon dioxide stays in the atmosphere and less carbon is stored.',
      ],
    },
  },
};

export function scienceExams(code: string): ExamQuestion[] {
  const units = scienceUnits[code] ?? [];
  return units.map((unit) => exams[code]?.[unit.title]).filter(Boolean) as ExamQuestion[];
}
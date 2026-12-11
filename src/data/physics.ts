import type { ScienceUnit } from './types';

// Physics — four units, twelve chapters, each with its own fact bank. Every
// chapter expands into a full 15-question quiz in ./drills.
export const physicsUnits: ScienceUnit[] = [
  {
    title: 'Forces and Motion',
    overview:
      'Speed, acceleration, force and momentum. Nearly every calculation starts from a rearranged equation, so keep the units visible while you work.',
    objectives: [
      'Calculate speed, acceleration, force and momentum.',
      'Interpret distance-time and velocity-time graphs.',
      'Apply Newton\u2019s laws to everyday and exam-style situations.',
    ],
    examTip:
      'Write the formula, substitute with units, then state the answer with its unit. A correct number with no unit rarely earns full marks.',
    chapters: [
      {
        number: 1,
        title: 'Motion and Graphs',
        notes: [
          'Speed = distance \u00f7 time; velocity is speed in a stated direction.',
          'Acceleration = change in velocity \u00f7 time, measured in m/s\u00b2.',
          'The gradient of a distance-time graph is speed; the area under a velocity-time graph is distance.',
        ],
        facts: [
          { term: 'Speed', definition: 'Distance travelled per unit time, measured in m/s' },
          { term: 'Velocity', definition: 'Speed in a stated direction, so it is a vector' },
          { term: 'Acceleration', definition: 'Rate of change of velocity, measured in m/s\u00b2' },
          { term: 'Deceleration', definition: 'Negative acceleration, where speed decreases' },
          { term: 'Distance-time graph', definition: 'A graph whose gradient gives the speed' },
          { term: 'Velocity-time graph', definition: 'A graph whose gradient gives acceleration and whose area gives distance' },
          { term: 'Scalar', definition: 'A quantity with magnitude only, such as speed or mass' },
        ],
        mcqs: [
          {
            q: 'A car travels 150 m in 10 s. What is its average speed?',
            options: ['15 m/s', '1.5 m/s', '150 m/s', '1500 m/s'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Speed = distance \u00f7 time = 150 \u00f7 10 = 15 m/s.',
          },
          {
            q: 'A cyclist speeds up from 4 m/s to 12 m/s in 4 s. What is the acceleration?',
            options: ['2 m/s\u00b2', '4 m/s\u00b2', '3 m/s\u00b2', '8 m/s\u00b2'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'a = (12 \u2212 4) \u00f7 4 = 2 m/s\u00b2.',
          },
        ],
      },
      {
        number: 2,
        title: "Forces and Newton's Laws",
        notes: [
          'A resultant force changes an object\u2019s speed or direction.',
          'Newton\u2019s second law: force = mass \u00d7 acceleration.',
          'Weight is a force, W = mg, with g \u2248 10 N/kg on Earth.',
        ],
        facts: [
          { term: 'Resultant force', definition: 'The single force with the same effect as all forces combined' },
          { term: 'Newton\u2019s first law', definition: 'An object stays at rest or in uniform motion unless a resultant force acts' },
          { term: 'Newton\u2019s second law', definition: 'Resultant force equals mass multiplied by acceleration' },
          { term: 'Newton\u2019s third law', definition: 'Every action has an equal and opposite reaction' },
          { term: 'Weight', definition: 'The force of gravity on a mass, calculated as W = mg' },
          { term: 'Friction', definition: 'A force opposing motion between surfaces in contact' },
          { term: 'Terminal velocity', definition: 'The steady speed reached when drag balances weight' },
        ],
        mcqs: [
          {
            q: 'A resultant force of 20 N acts on a 4 kg mass. What is the acceleration?',
            options: ['5 m/s\u00b2', '80 m/s\u00b2', '0.2 m/s\u00b2', '24 m/s\u00b2'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'a = F \u00f7 m = 20 \u00f7 4 = 5 m/s\u00b2.',
          },
          {
            q: 'What is the weight of a 60 kg student on Earth (g = 10 N/kg)?',
            options: ['600 N', '60 N', '6 N', '6000 N'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'W = mg = 60 \u00d7 10 = 600 N.',
          },
        ],
      },
      {
        number: 3,
        title: 'Momentum and Collisions',
        notes: [
          'Momentum = mass \u00d7 velocity, measured in kg m/s.',
          'In a closed system, total momentum before a collision equals total momentum after.',
          'Momentum has direction, so opposite directions have opposite signs.',
        ],
        facts: [
          { term: 'Momentum', definition: 'Mass multiplied by velocity, in kg m/s' },
          { term: 'Conservation of momentum', definition: 'Total momentum stays constant in a closed system' },
          { term: 'Elastic collision', definition: 'A collision where kinetic energy is conserved' },
          { term: 'Inelastic collision', definition: 'A collision where some kinetic energy is transferred to heat or sound' },
          { term: 'Impulse', definition: 'Change in momentum, equal to force multiplied by time' },
          { term: 'Closed system', definition: 'A system with no external forces acting on it' },
          { term: 'Recoil', definition: 'The backward motion of an object after ejecting mass forwards' },
        ],
        mcqs: [
          {
            q: 'A 2 kg ball moves at 3 m/s. What is its momentum?',
            options: ['6 kg m/s', '1.5 kg m/s', '5 kg m/s', '12 kg m/s'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Momentum = mv = 2 \u00d7 3 = 6 kg m/s.',
          },
          {
            q: 'In a perfectly elastic collision, which quantity is conserved?',
            options: ['Kinetic energy', 'Temperature', 'Total mass only', 'Friction'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Elastic collisions conserve both momentum and kinetic energy.',
          },
        ],
      },
      {
        number: 4,
        title: 'Work, Energy and Power',
        notes: [
          'Work done = force \u00d7 distance moved in the direction of the force.',
          'Kinetic energy = \u00bdmv\u00b2 and gravitational potential energy = mgh.',
          'Power = energy transferred \u00f7 time, measured in watts.',
        ],
        facts: [
          { term: 'Work done', definition: 'Force multiplied by distance moved along the force, in joules' },
          { term: 'Kinetic energy', definition: 'Energy of motion, calculated as \u00bdmv\u00b2' },
          { term: 'Gravitational potential energy', definition: 'Energy stored by height, calculated as mgh' },
          { term: 'Power', definition: 'Rate of energy transfer, in watts' },
          { term: 'Efficiency', definition: 'Useful energy output divided by total energy input' },
          { term: 'Conservation of energy', definition: 'Energy is transferred, never created or destroyed' },
          { term: 'Dissipation', definition: 'Energy spread to the surroundings as heat or sound' },
        ],
        mcqs: [
          {
            q: 'A force of 30 N moves a box 4 m. How much work is done?',
            options: ['120 J', '34 J', '7.5 J', '120 W'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Work = 30 \u00d7 4 = 120 J.',
          },
          {
            q: 'A machine uses 500 J of energy to produce 150 J of useful energy. What is its efficiency?',
            options: ['30%', '350%', '15%', '70%'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Efficiency = 150 \u00f7 500 = 0.30, or 30%.',
          },
        ],
      },
    ],
  },
  {
    title: 'Waves, Light and Sound',
    overview:
      'Waves transfer energy without transferring matter. Learn the vocabulary first, then apply v = f\u03bb to every wave question.',
    objectives: [
      'Describe transverse and longitudinal waves.',
      'Use the wave equation to calculate speed, frequency and wavelength.',
      'Explain reflection, refraction, and the electromagnetic spectrum.',
    ],
    examTip:
      'When a wave enters a denser medium its speed falls, so its wavelength shortens while the frequency stays the same.',
    chapters: [
      {
        number: 5,
        title: 'Wave Properties',
        notes: [
          'Wave speed = frequency \u00d7 wavelength.',
          'Frequency = 1 \u00f7 period, measured in hertz.',
          'In a transverse wave the vibration is perpendicular to travel; in a longitudinal wave it is parallel.',
        ],
        facts: [
          { term: 'Amplitude', definition: 'The maximum displacement from the rest position' },
          { term: 'Wavelength', definition: 'The distance between two matching points on consecutive waves' },
          { term: 'Frequency', definition: 'The number of waves passing a point each second, in hertz' },
          { term: 'Period', definition: 'The time for one complete wave, equal to 1 \u00f7 frequency' },
          { term: 'Transverse wave', definition: 'A wave whose vibration is perpendicular to its direction of travel' },
          { term: 'Longitudinal wave', definition: 'A wave whose vibration is parallel to its direction of travel' },
          { term: 'Wave speed', definition: 'Frequency multiplied by wavelength, in m/s' },
        ],
        mcqs: [
          {
            q: 'A wave has frequency 50 Hz and wavelength 2 m. What is its speed?',
            options: ['100 m/s', '25 m/s', '52 m/s', '0.04 m/s'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'v = f\u03bb = 50 \u00d7 2 = 100 m/s.',
          },
          {
            q: 'Which of these is a longitudinal wave?',
            options: ['Sound', 'Light', 'Radio', 'X-rays'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Sound vibrations are parallel to travel; the others are transverse.',
          },
        ],
      },
      {
        number: 6,
        title: 'Reflection and Refraction',
        notes: [
          'The law of reflection: angle of incidence equals angle of reflection.',
          'Refraction is the change in direction when a wave changes speed.',
          'Entering a denser medium, light slows down and bends towards the normal.',
        ],
        facts: [
          { term: 'Normal', definition: 'An imaginary line perpendicular to the surface at the point of reflection' },
          { term: 'Angle of incidence', definition: 'The angle between the incident ray and the normal' },
          { term: 'Angle of reflection', definition: 'The angle between the reflected ray and the normal' },
          { term: 'Refraction', definition: 'The change in direction of a wave when its speed changes' },
          { term: 'Total internal reflection', definition: 'Complete reflection when light exceeds the critical angle' },
          { term: 'Critical angle', definition: 'The angle of incidence giving a refracted angle of 90\u00b0' },
          { term: 'Dispersion', definition: 'The splitting of white light into colours of different wavelengths' },
        ],
        mcqs: [
          {
            q: 'A ray hits a mirror at 35\u00b0 to the normal. What is the angle of reflection?',
            options: ['35\u00b0', '55\u00b0', '70\u00b0', '145\u00b0'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The angle of reflection equals the angle of incidence.',
          },
          {
            q: 'What happens to the frequency of light when it enters glass?',
            options: ['It stays the same', 'It increases', 'It halves', 'It becomes zero'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Frequency is set by the source; speed and wavelength change, not frequency.',
          },
        ],
      },
      {
        number: 7,
        title: 'Sound and the Electromagnetic Spectrum',
        notes: [
          'Sound needs a medium; it cannot travel through a vacuum.',
          'The EM spectrum runs radio, microwave, infrared, visible, ultraviolet, X-ray, gamma.',
          'All EM waves travel at 3 \u00d7 10\u2078 m/s in a vacuum.',
        ],
        facts: [
          { term: 'Pitch', definition: 'How high or low a sound is, set by its frequency' },
          { term: 'Loudness', definition: 'How intense a sound is, set by its amplitude' },
          { term: 'Ultrasound', definition: 'Sound with a frequency above 20,000 Hz, beyond human hearing' },
          { term: 'Electromagnetic spectrum', definition: 'The family of transverse waves including radio, light and gamma' },
          { term: 'Infrared', definition: 'Radiation used for heating and thermal imaging' },
          { term: 'Ultraviolet', definition: 'Radiation beyond violet light that can damage skin cells' },
          { term: 'Gamma radiation', definition: 'The most penetrating EM radiation, used in sterilisation' },
        ],
        mcqs: [
          {
            q: 'Which EM wave has the shortest wavelength?',
            options: ['Gamma', 'Radio', 'Infrared', 'Visible'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Gamma rays sit at the high-frequency, short-wavelength end.',
          },
          {
            q: 'Why can sound not travel through a vacuum?',
            options: ['It needs particles to vibrate', 'It is a transverse wave', 'It travels too quickly', 'It has no frequency'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Sound is a mechanical wave and needs a medium to carry the vibration.',
          },
        ],
      },
    ],
  },
  {
    title: 'Electricity and Magnetism',
    overview:
      'Charge, current, voltage and resistance, then the link between current and magnetism. Circuit rules are the backbone of every calculation.',
    objectives: [
      'Draw and interpret series and parallel circuits.',
      'Use V = IR and P = VI accurately.',
      'Describe electromagnets, the motor effect and induction.',
    ],
    examTip:
      'In a series circuit the current is the same everywhere; in parallel the voltage across each branch is the same.',
    chapters: [
      {
        number: 8,
        title: 'Circuits',
        notes: [
          'Current is the rate of flow of charge, measured in amperes.',
          'Charge = current \u00d7 time, in coulombs.',
          'In series, current is the same everywhere and voltages add.',
        ],
        facts: [
          { term: 'Current', definition: 'Rate of flow of charge, measured in amperes' },
          { term: 'Charge', definition: 'Current multiplied by time, measured in coulombs' },
          { term: 'Potential difference', definition: 'Energy transferred per unit charge, in volts' },
          { term: 'Series circuit', definition: 'A single path where current is the same at every point' },
          { term: 'Parallel circuit', definition: 'A circuit with branches where voltage is the same across each' },
          { term: 'Ammeter', definition: 'A meter placed in series to measure current' },
          { term: 'Voltmeter', definition: 'A meter placed in parallel to measure potential difference' },
        ],
        mcqs: [
          {
            q: 'A current of 2 A flows for 30 s. How much charge passes?',
            options: ['60 C', '15 C', '32 C', '0.07 C'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Q = It = 2 \u00d7 30 = 60 C.',
          },
          {
            q: 'In a series circuit, what is true of the current?',
            options: ['It is the same everywhere', 'It splits at every junction', 'It is zero', 'It doubles at the battery'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'There is only one path, so the current is the same at every point.',
          },
        ],
      },
      {
        number: 9,
        title: 'Resistance and Power',
        notes: [
          'Ohm\u2019s law: V = IR for a component at constant temperature.',
          'Resistance is measured in ohms and opposes current.',
          'Electrical power P = VI, and energy transferred = power \u00d7 time.',
        ],
        facts: [
          { term: 'Resistance', definition: 'Opposition to current, measured in ohms' },
          { term: 'Ohm\u2019s law', definition: 'Voltage equals current multiplied by resistance' },
          { term: 'Electrical power', definition: 'Energy transferred per second, calculated as P = VI' },
          { term: 'Energy transferred', definition: 'Power multiplied by time, in joules' },
          { term: 'Series resistance', definition: 'Individual resistances added together' },
          { term: 'Parallel resistance', definition: 'Combined resistance less than the smallest individual resistor' },
          { term: 'Filament lamp', definition: 'A component whose resistance rises as it heats up' },
        ],
        mcqs: [
          {
            q: 'A 12 V supply drives 3 A through a resistor. What is its resistance?',
            options: ['4 \u03a9', '36 \u03a9', '15 \u03a9', '0.25 \u03a9'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'R = V \u00f7 I = 12 \u00f7 3 = 4 \u03a9.',
          },
          {
            q: 'Two 6 \u03a9 resistors are connected in parallel. What is their combined resistance?',
            options: ['3 \u03a9', '12 \u03a9', '6 \u03a9', '1.5 \u03a9'],
            answer: 0,
            difficulty: 'medium',
            explanation: '1/R = 1/6 + 1/6 = 1/3, so R = 3 \u03a9.',
          },
        ],
      },
      {
        number: 10,
        title: 'Magnetism and Electromagnetism',
        notes: [
          'A current-carrying wire produces a magnetic field around it.',
          'The motor effect is the force on a current in a magnetic field.',
          'Electromagnetic induction generates a voltage when a conductor cuts magnetic field lines.',
        ],
        facts: [
          { term: 'Magnetic field', definition: 'The region around a magnet where a force acts on magnetic material' },
          { term: 'Electromagnet', definition: 'A magnet made from a coil of wire carrying current' },
          { term: 'Motor effect', definition: 'The force on a current-carrying conductor in a magnetic field' },
          { term: 'Electromagnetic induction', definition: 'Generating a voltage by changing the magnetic field through a conductor' },
          { term: 'Generator', definition: 'A device that converts kinetic energy into electrical energy by induction' },
          { term: 'Transformer', definition: 'A device that changes the size of an alternating voltage' },
          { term: 'Fleming\u2019s left-hand rule', definition: 'A rule predicting the direction of force, current and field in a motor' },
        ],
        mcqs: [
          {
            q: 'What does increasing the current in an electromagnet do?',
            options: ['Strengthens the magnetic field', 'Weakens the magnetic field', 'Removes the field', 'Changes the field to gravity'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'A larger current produces a stronger magnetic field around the coil.',
          },
          {
            q: 'Electromagnetic induction requires:',
            options: ['A changing magnetic field through a conductor', 'A constant magnetic field', 'Zero resistance', 'A vacuum'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'A voltage is induced only when the magnetic field through the conductor changes.',
          },
        ],
      },
    ],
  },
  {
    title: 'Thermal and Nuclear Physics',
    overview:
      'Particles, energy transfer and radioactivity. These topics reward precise vocabulary and clear descriptions of processes.',
    objectives: [
      'Describe conduction, convection and radiation.',
      'Use E = mc\u0394T to calculate specific heat problems.',
      'Explain alpha, beta and gamma radiation and half-life.',
    ],
    examTip:
      'Use the correct radiation name: alpha and beta are particles, gamma is a wave. The mark is often for that term alone.',
    chapters: [
      {
        number: 11,
        title: 'Thermal Energy and Specific Heat',
        notes: [
          'Conduction transfers energy by vibrating particles in solids.',
          'Convection transfers energy by convection currents in fluids.',
          'E = mc\u0394T gives the energy needed to heat a mass.',
        ],
        facts: [
          { term: 'Conduction', definition: 'Energy transfer by vibrating particles in a solid' },
          { term: 'Convection', definition: 'Energy transfer by the movement of hotter, less dense fluid' },
          { term: 'Radiation', definition: 'Energy transfer by infrared waves, needing no medium' },
          { term: 'Specific heat capacity', definition: 'Energy needed to raise 1 kg of a substance by 1\u00b0C' },
          { term: 'Thermal conductivity', definition: 'How quickly a material conducts heat' },
          { term: 'Latent heat', definition: 'Energy needed to change the state of a substance without changing its temperature' },
          { term: 'Thermal equilibrium', definition: 'When two objects reach the same temperature and stop transferring energy' },
        ],
        mcqs: [
          {
            q: 'Which method of heat transfer does not need a medium?',
            options: ['Radiation', 'Conduction', 'Convection', 'Evaporation'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Infrared radiation can travel through a vacuum.',
          },
          {
            q: 'How much energy heats 2 kg of water by 10\u00b0C (c = 4200 J/kg\u00b0C)?',
            options: ['84,000 J', '8,400 J', '42,000 J', '840,000 J'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'E = mc\u0394T = 2 \u00d7 4200 \u00d7 10 = 84,000 J.',
          },
        ],
      },
      {
        number: 12,
        title: 'Radioactivity',
        notes: [
          'Alpha particles are helium nuclei; beta are fast electrons; gamma is a wave.',
          'Half-life is the time for half the unstable nuclei to decay.',
          'Alpha is least penetrating but most ionising.',
        ],
        facts: [
          { term: 'Alpha particle', definition: 'A helium nucleus with two protons and two neutrons' },
          { term: 'Beta particle', definition: 'A fast-moving electron emitted from a decaying nucleus' },
          { term: 'Gamma radiation', definition: 'A high-energy electromagnetic wave emitted by a nucleus' },
          { term: 'Half-life', definition: 'The time for half the radioactive nuclei in a sample to decay' },
          { term: 'Ionisation', definition: 'Removing electrons from atoms, which damages living cells' },
          { term: 'Background radiation', definition: 'Radiation present at all times from natural and man-made sources' },
          { term: 'Nuclear fission', definition: 'Splitting a large nucleus and releasing energy' },
        ],
        mcqs: [
          {
            q: 'Which radiation is the most ionising?',
            options: ['Alpha', 'Beta', 'Gamma', 'Infrared'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Alpha particles are large and highly ionising, though easily stopped.',
          },
          {
            q: 'A sample has a half-life of 4 days. What fraction remains after 8 days?',
            options: ['1/4', '1/2', '1/8', '0'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Two half-lives pass, so 1/2 \u00d7 1/2 = 1/4 remains.',
          },
        ],
      },
    ],
  },
];
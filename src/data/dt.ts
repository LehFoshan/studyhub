import type { ScienceUnit } from './science/types';

// Design & Technology — four units, twelve chapters, each with its own fact
// bank. Every chapter expands into a full 15-question quiz in ./science/drills.
export const dtUnits: ScienceUnit[] = [
  {
    title: 'Materials and Their Properties',
    overview:
      'Timbers, metals, polymers and textiles. Most exam questions ask you to choose a material and justify it, so link every property to a real use.',
    objectives: [
      'Classify materials by source, structure and behaviour.',
      'Select a material for a given product and justify the choice.',
      'Describe the working properties that matter in manufacture.',
    ],
    examTip:
      'Name the material, state the property, then name the product. "PVC is a tough thermoplastic, so it is used for drainpipes" earns more than "it is strong".',
    chapters: [
      {
        number: 1,
        title: 'Timbers and Manufactured Boards',
        notes: [
          'Hardwoods come from deciduous trees (oak, ash) and softwoods from coniferous trees (pine).',
          'Manufactured boards are made by bonding timber particles, veneers or fibres together.',
          'Seasoning reduces the moisture content so the timber does not warp or split later.',
        ],
        facts: [
          { term: 'Hardwood', definition: 'Timber from a deciduous, broad-leaved tree such as oak or ash' },
          { term: 'Softwood', definition: 'Timber from a coniferous, needle-leaved tree such as pine' },
          { term: 'Manufactured board', definition: 'A sheet material made by bonding timber particles, fibres or veneers' },
          { term: 'Seasoning', definition: 'Drying timber to reduce its moisture content before use' },
          { term: 'Kiln drying', definition: 'Seasoning timber quickly by heating it in a controlled kiln' },
          { term: 'Veneer', definition: 'A thin slice of timber glued to a board to give a decorative surface' },
          { term: 'Grain', definition: 'The direction of the fibres in timber, which affects strength and finish' },
        ],
        mcqs: [
          {
            q: 'Oak is best described as a:',
            options: ['Hardwood', 'Softwood', 'Manufactured board', 'Polymer'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Oak comes from a deciduous, broad-leaved tree, so it is a hardwood.',
          },
          {
            q: 'Why is plywood made from layers with alternating grain direction?',
            options: ['To increase strength and reduce warping', 'To make it heavier', 'To make it cheaper only', 'To allow it to melt'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Alternating the grain gives strength in both directions and reduces the board warping.',
          },
        ],
      },
      {
        number: 2,
        title: 'Metals and Alloys',
        notes: [
          'Ferrous metals contain iron, so they can rust; non-ferrous metals do not.',
          'An alloy is a mixture of a metal with other elements to improve its properties.',
          'Metals are good conductors of heat and electricity, which suits cookware and wiring.',
        ],
        facts: [
          { term: 'Ferrous metal', definition: 'A metal containing iron, which is magnetic and can rust' },
          { term: 'Non-ferrous metal', definition: 'A metal that contains no iron, such as aluminium or copper' },
          { term: 'Alloy', definition: 'A mixture of a metal with other metals or elements to improve properties' },
          { term: 'Malleability', definition: 'The ability of a material to be shaped by hammering or pressing' },
          { term: 'Ductility', definition: 'The ability of a metal to be drawn out into a wire' },
          { term: 'Galvanising', definition: 'Coating steel with zinc to protect it from rusting' },
          { term: 'Conduction', definition: 'The transfer of heat or electricity through a material' },
        ],
        mcqs: [
          {
            q: 'Which metal is ferrous?',
            options: ['Steel', 'Aluminium', 'Copper', 'Brass'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Steel contains iron, so it is ferrous and can rust.',
          },
          {
            q: 'Why is copper used for electrical wiring?',
            options: ['It is a very good conductor and is ductile', 'It is an insulator', 'It is a polymer', 'It melts easily at low temperature'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Copper conducts electricity well and can be drawn into wire, which suits wiring.',
          },
        ],
      },
      {
        number: 3,
        title: 'Polymers and Textiles',
        notes: [
          'Thermoplastics soften when reheated and can be reshaped many times.',
          'Thermosets set permanently and cannot be reheated or remoulded.',
          'Fabrics are woven, knitted or bonded, and each construction behaves differently.',
        ],
        facts: [
          { term: 'Thermoplastic', definition: 'A polymer that softens on heating and can be reshaped repeatedly' },
          { term: 'Thermoset', definition: 'A polymer that sets permanently and cannot be reheated and remoulded' },
          { term: 'Elastomer', definition: 'A polymer that can stretch and return to its original shape' },
          { term: 'Polymerisation', definition: 'The process of joining many small molecules into long chains' },
          { term: 'Woven fabric', definition: 'Fabric made by interlacing warp and weft threads' },
          { term: 'Knitted fabric', definition: 'Fabric made from interlocking loops of yarn, so it stretches' },
          { term: 'Biodegradable', definition: 'Able to be broken down naturally by micro-organisms' },
        ],
        mcqs: [
          {
            q: 'Which polymer can be reheated and reshaped?',
            options: ['A thermoplastic', 'A thermoset', 'An elastomer only', 'A natural fibre'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Thermoplastics soften on heating, so they can be recycled and reshaped.',
          },
          {
            q: 'Why is knitted fabric often used for sportswear?',
            options: ['It stretches and allows movement', 'It cannot stretch', 'It is rigid and stiff', 'It is waterproof by nature'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Interlocking loops let knitted fabric stretch, which suits active movement.',
          },
        ],
      },
    ],
  },
  {
    title: 'Design and Communication',
    overview:
      'How designers move from a problem to a workable idea. the brief, the specification, research, and the drawings that let someone else make it.',
    objectives: [
      'Write a design brief and a clear specification.',
      'Carry out and use primary and secondary research.',
      'Read and produce isometric and orthographic drawings.',
    ],
    examTip:
      'A specification must be a list of measurable requirements ("must hold at least 2 litres"), not wishes ("must look nice").',
    chapters: [
      {
        number: 4,
        title: 'The Design Process',
        notes: [
          'A design brief states the problem; the specification states the measurable requirements.',
          'Iterative design improves a product in cycles of testing and modification.',
          'A prototype is a working model used to test an idea before full production.',
        ],
        facts: [
          { term: 'Design brief', definition: 'A short statement of the problem the product must solve' },
          { term: 'Specification', definition: 'A list of measurable requirements the product must meet' },
          { term: 'Iterative design', definition: 'Improving a design in repeated cycles of testing and modification' },
          { term: 'Prototype', definition: 'An early working model used to test a design' },
          { term: 'Client', definition: 'The person or company paying for the product' },
          { term: 'End user', definition: 'The person who will actually use the product' },
          { term: 'Constraint', definition: 'A restriction such as cost, time or available equipment' },
        ],
        mcqs: [
          {
            q: 'What is the main purpose of a design specification?',
            options: ['To list measurable requirements the product must meet', 'To record the selling price', 'To advertise the product', 'To choose the manufacturer'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The specification sets out measurable requirements used to judge every design idea.',
          },
          {
            q: 'Iterative design is best described as:',
            options: ['Repeated testing and improving in cycles', 'Making one version and stopping', 'Copying a competitor', 'Skipping research'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Iteration means testing, learning and improving repeatedly.',
          },
        ],
      },
      {
        number: 5,
        title: 'Research and Communication',
        notes: [
          'Primary research collects new data from users; secondary research uses existing sources.',
          'Isometric drawings show a three-dimensional view at 30\u00b0 angles.',
          'Orthographic projection shows three views: plan, front and side.',
        ],
        facts: [
          { term: 'Primary research', definition: 'New data collected directly from users by interview, survey or test' },
          { term: 'Secondary research', definition: 'Using information that already exists, such as books or databases' },
          { term: 'Isometric drawing', definition: 'A 3D drawing using 30\u00b0 axes and no perspective' },
          { term: 'Orthographic projection', definition: 'Separate plan, front and side views of a product' },
          { term: 'Annotation', definition: 'Written notes on a design explaining materials, sizes and features' },
          { term: 'Scale drawing', definition: 'A drawing reduced or enlarged by a set ratio while keeping proportions' },
          { term: 'Net', definition: 'A flat shape that folds up into a 3D form, often used for packaging' },
        ],
        mcqs: [
          {
            q: 'A questionnaire you write and give to users is:',
            options: ['Primary research', 'Secondary research', 'A specification', 'A prototype'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'It collects new data directly from users, so it is primary research.',
          },
          {
            q: 'Which drawing shows the plan, front and side views separately?',
            options: ['Orthographic projection', 'Isometric drawing', 'A net', 'A rendering'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Orthographic projection lays out each view separately so dimensions can be read.',
          },
        ],
      },
      {
        number: 6,
        title: 'CAD and Modelling',
        notes: [
          'CAD allows fast changes, accurate dimensions and realistic rendering.',
          'Virtual models can be tested for stress and fit before anything is made.',
          'Solid models can be exported directly for 3D printing or CNC machining.',
        ],
        facts: [
          { term: 'CAD', definition: 'Computer-Aided Design, drawing and modelling a product using software' },
          { term: 'Rendering', definition: 'A realistic image generated from a CAD model' },
          { term: 'Virtual modelling', definition: 'Testing a design digitally before making a physical version' },
          { term: 'Rapid prototyping', definition: 'Making a test part quickly, often by 3D printing' },
          { term: 'Sketch modelling', definition: 'Building physical models from card or foam to explore shape' },
          { term: 'Working drawing', definition: 'A fully dimensioned drawing from which a part can be made' },
          { term: 'File format', definition: 'The digital standard a CAD model is saved in, such as STL or DXF' },
        ],
        mcqs: [
          {
            q: 'What does CAD stand for?',
            options: ['Computer-Aided Design', 'Creative Art Design', 'Computer-Assisted Drawing', 'Calculated Assembly Design'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'CAD is Computer-Aided Design.',
          },
          {
            q: 'Which advantage does CAD have over hand drawing?',
            options: ['Designs can be edited quickly and rendered realistically', 'It needs no skill at all', 'It removes the need for testing', 'It always reduces cost'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'CAD allows fast editing, accurate dimensions and realistic images.',
          },
        ],
      },
    ],
  },
  {
    title: 'Manufacturing and Production',
    overview:
      'Tools, joining methods and the scale of production. Match the process to the number of products and the material.',
    objectives: [
      'Select appropriate tools, jigs and processes.',
      'Choose a scale of production for a given demand.',
      'Explain how quality is controlled and assured.',
    ],
    examTip:
      'Every process question wants a reason. "Injection moulding, because it gives thousands of identical parts quickly" beats naming the process alone.',
    chapters: [
      {
        number: 7,
        title: 'Tools and Processes',
        notes: [
          'A jig holds the work or guides a tool so a cut is repeatable.',
          'Vacuum forming shapes a heated thermoplastic sheet over a former.',
          'Casting pours a liquid material into a mould where it sets.',
        ],
        facts: [
          { term: 'Jig', definition: 'A device that holds work or guides a tool to make repeated work accurate' },
          { term: 'Former', definition: 'The shape a material is moulded over during vacuum forming' },
          { term: 'Vacuum forming', definition: 'Shaping a heated thermoplastic sheet by sucking it over a former' },
          { term: 'Injection moulding', definition: 'Forcing molten polymer into a mould to mass-produce identical parts' },
          { term: 'Casting', definition: 'Pouring a liquid material into a mould where it sets into shape' },
          { term: 'Die cutting', definition: 'Cutting shapes out of sheet material using a shaped blade' },
          { term: 'Bending', definition: 'Forming a permanent fold in sheet material using a strip heater or press' },
        ],
        mcqs: [
          {
            q: 'What is the main purpose of a jig?',
            options: ['To make repeated work accurate', 'To melt material', 'To paint a surface', 'To measure weight'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'A jig holds or guides the work so repeated pieces come out identical.',
          },
          {
            q: 'Vacuum forming is most suitable for:',
            options: ['Thin thermoplastic sheet shaped over a former', 'Solid metal billets', 'Woven fabric', 'Glass rods'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Vacuum forming shapes heated thermoplastic sheet over a former.',
          },
        ],
      },
      {
        number: 8,
        title: 'Scales of Production',
        notes: [
          'Job production makes one bespoke item at a time.',
          'Batch production makes a set quantity, then switches to another product.',
          'Mass production makes large volumes of identical items on a continuous line.',
        ],
        facts: [
          { term: 'Job production', definition: 'Making a single, often bespoke, product to order' },
          { term: 'Batch production', definition: 'Making a set quantity before changing to another product' },
          { term: 'Mass production', definition: 'Making very large numbers of identical products continuously' },
          { term: 'Continuous production', definition: 'Running a process non-stop, such as extruding plastic profile' },
          { term: 'Standardisation', definition: 'Making parts to a fixed size so they can be swapped between units' },
          { term: 'Unit cost', definition: 'The cost of producing one item, which falls as volume rises' },
          { term: 'Tooling cost', definition: 'The one-off cost of making moulds and jigs for a production run' },
        ],
        mcqs: [
          {
            q: 'Which method best suits a one-off wedding dress?',
            options: ['Job production', 'Mass production', 'Continuous production', 'Batch production'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'A bespoke single item is made by job production.',
          },
          {
            q: 'Why does unit cost usually fall as production volume rises?',
            options: ['Fixed tooling and setup costs are spread over more units', 'Materials become free', 'Workers earn less', 'Quality is ignored'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'One-off tooling and setup costs are shared across more items, so cost per unit drops.',
          },
        ],
      },
      {
        number: 9,
        title: 'Quality and Tolerance',
        notes: [
          'A tolerance is the acceptable range of variation on a dimension.',
          'Quality control inspects finished work against a standard.',
          'Quality assurance builds checks into every stage so faults are prevented, not just found.',
        ],
        facts: [
          { term: 'Tolerance', definition: 'The acceptable range of variation allowed on a dimension' },
          { term: 'Quality control', definition: 'Inspecting finished products against a standard' },
          { term: 'Quality assurance', definition: 'Checking quality at every stage so faults are prevented' },
          { term: 'Go/no-go gauge', definition: 'A gauge that quickly checks whether a part is within tolerance' },
          { term: 'Standard component', definition: 'A ready-made part made to a fixed size, such as a screw' },
          { term: 'Interchangeability', definition: 'Identical parts that can be swapped without adjustment' },
          { term: 'Temporary joint', definition: 'A fixing that can be taken apart, such as a screw or knock-down fitting' },
        ],
        mcqs: [
          {
            q: 'A tolerance specifies:',
            options: ['The acceptable range for a dimension', 'The selling price', 'The material supplier', 'The colour of the product'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'A tolerance is the permitted variation on a size, such as 10 mm \u00b1 0.2 mm.',
          },
          {
            q: 'Quality assurance differs from quality control because it:',
            options: ['Prevents faults by checking at every stage', 'Only inspects the finished product', 'Ignores standards', 'Is done only by the client'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Quality assurance builds checks into each stage rather than only inspecting the end product.',
          },
        ],
      },
    ],
  },
  {
    title: 'Sustainability and Evaluation',
    overview:
      'Designing responsibly and testing honestly. Sustainability, ergonomics and evaluation are the marks most often lost to vague answers.',
    objectives: [
      'Apply the six Rs to reduce environmental impact.',
      'Design to human measurements and abilities.',
      'Evaluate a product against its specification.',
    ],
    examTip:
      'Evaluation must compare the product to the specification point by point. Saying "it works well" earns nothing without evidence.',
    chapters: [
      {
        number: 10,
        title: 'Sustainability and the Environment',
        notes: [
          'The six Rs are rethink, refuse, reduce, reuse, repair and recycle.',
          'A life cycle assessment tracks impact from raw material to disposal.',
          'Planned obsolescence shortens a product\u2019s life, which increases waste.',
        ],
        facts: [
          { term: 'Sustainable design', definition: 'Designing so a product minimises harm across its whole life' },
          { term: 'The six Rs', definition: 'Rethink, refuse, reduce, reuse, repair and recycle' },
          { term: 'Carbon footprint', definition: 'The total greenhouse gases released by making and using a product' },
          { term: 'Life cycle assessment', definition: 'Analysing environmental impact from raw material to disposal' },
          { term: 'Renewable material', definition: 'A material that can be regrown or replenished, such as timber' },
          { term: 'Recyclability', definition: 'How easily a material can be recovered and made into new products' },
          { term: 'Planned obsolescence', definition: 'Deliberately designing a product to become outdated or fail' },
        ],
        mcqs: [
          {
            q: 'Which of these is one of the six Rs of sustainable design?',
            options: ['Repair', 'Reheat', 'Redraw', 'Reformat'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Repair is one of rethink, refuse, reduce, reuse, repair and recycle.',
          },
          {
            q: 'A life cycle assessment considers impact:',
            options: ['From raw material extraction to disposal', 'Only during manufacture', 'Only during use', 'Only of packaging'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'An LCA covers the whole life, from raw materials through manufacture and use to disposal.',
          },
        ],
      },
      {
        number: 11,
        title: 'Ergonomics and Anthropometrics',
        notes: [
          'Anthropometrics uses body measurements to set product sizes.',
          'Ergonomics designs for comfort, safety and ease of use.',
          'Inclusive design makes a product usable by the widest range of people.',
        ],
        facts: [
          { term: 'Ergonomics', definition: 'Designing products for comfortable, safe and efficient use' },
          { term: 'Anthropometrics', definition: 'The measurement of the human body to set product dimensions' },
          { term: 'Percentile', definition: 'A value showing the percentage of a population below a measurement' },
          { term: 'Inclusive design', definition: 'Designing so the widest possible range of people can use a product' },
          { term: 'Usability', definition: 'How easily and safely a product can be used for its purpose' },
          { term: 'User-centred design', definition: 'Designing around the needs of the end user at every stage' },
          { term: 'Accessibility', definition: 'Designing so people with disabilities can use a product independently' },
        ],
        mcqs: [
          {
            q: 'Anthropometrics is the study of:',
            options: ['Human body measurements', 'Material strengths', 'Colour theory', 'Production costs'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Anthropometrics uses body measurements to decide product sizes.',
          },
          {
            q: 'A chair designed to fit the 5th to 95th percentile of users is aiming for:',
            options: ['Inclusive design', 'Planned obsolescence', 'Job production', 'Standardisation only'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Designing for a wide percentile range makes the chair usable by most people, which is inclusive design.',
          },
        ],
      },
      {
        number: 12,
        title: 'Testing and Evaluation',
        notes: [
          'Testing should check each specification point, not just overall appearance.',
          'Focus groups and market testing reveal how real users respond.',
          'Evaluation should suggest specific improvements, not general praise.',
        ],
        facts: [
          { term: 'Prototype testing', definition: 'Checking a working model against the specification before production' },
          { term: 'Focus group', definition: 'A small group of users who give feedback on a design' },
          { term: 'Market testing', definition: 'Selling a product on a small scale to judge demand' },
          { term: 'Specification compliance', definition: 'Evidence that each requirement in the specification is met' },
          { term: 'Iterative improvement', definition: 'Refining a design after testing reveals weaknesses' },
          { term: 'Failure mode', definition: 'The way in which a product could realistically fail' },
          { term: 'Feedback', definition: 'Comments from users that inform the next version of a design' },
        ],
        mcqs: [
          {
            q: 'The strongest evidence in an evaluation is:',
            options: ['Each specification point checked against test results', 'A personal opinion that it looks good', 'A list of materials used', 'The selling price'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Evaluation should test the product against every measurable specification point.',
          },
          {
            q: 'A prototype is tested mainly to:',
            options: ['Find weaknesses before full production', 'Increase the sale price', 'Satisfy the material supplier', 'Replace the specification'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Prototypes reveal faults and let the design be improved before production.',
          },
        ],
      },
    ],
  },
];
import type { ScienceUnit } from './science/types';

// Art & Design — follows the Cambridge IGCSE 0400 structure: the four assessment
// objectives (Record, Explore, Develop, Present), the areas of study, then the
// portfolio and the externally set assignment. Four units, twelve chapters.
export const artDesignUnits: ScienceUnit[] = [
  {
    title: 'Recording and Researching',
    overview:
      'Every project begins with looking closely. This unit covers observational drawing, how materials behave, and how research into artists turns looking into ideas you can use.',
    objectives: [
      'Record observations using line, tone and form.',
      'Choose and control a range of media and techniques.',
      'Research artists and contexts that inform your own work.',
    ],
    examTip:
      'Annotation earns marks in its own right. Write what you observed, what you tried, and what you would change \u2014 not what you simply did.',
    chapters: [
      {
        number: 1,
        title: 'Observational Drawing and Recording',
        notes: [
          'Recording is about seeing accurately: measure proportions before adding detail.',
          'Line describes edges, tone describes light and form, and mark-making describes texture.',
          'Drawing from primary sources \u2014 real objects \u2014 is stronger evidence than copying a photograph.',
        ],
        facts: [
          { term: 'Observational drawing', definition: 'Drawing directly from a real object or scene' },
          { term: 'Proportion', definition: 'The relative size of parts of a subject to each other' },
          { term: 'Tone', definition: 'The lightness or darkness of a colour or area' },
          { term: 'Contour line', definition: 'A line that follows the edge or surface of a form' },
          { term: 'Mark-making', definition: 'Using varied marks to suggest texture and weight' },
          { term: 'Foreshortening', definition: 'Drawing a form shorter than it is to show it receding' },
        ],
        mcqs: [
          {
            q: 'Foreshortening is used to:',
            options: ['Show that a form is receding into depth', 'Make an object look larger', 'Blend two colours', 'Create a flat pattern'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Foreshortening compresses a form to show it pointing away from the viewer.',
          },
          {
            q: 'Recording from a primary source means drawing:',
            options: ['The actual object in front of you', 'A photograph from the internet', 'A textbook illustration', 'Another artist\u2019s painting'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Primary source recording means working from direct observation.',
          },
          {
            q: 'Tone in a drawing describes:',
            options: ['Lightness and darkness', 'Colour temperature', 'Line weight only', 'The size of the paper'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Tone shows where light falls and how forms turn away from it.',
          },
        ],
      },
      {
        number: 2,
        title: 'Media, Materials and Techniques',
        notes: [
          'Each medium has particular properties: pencil for detail, charcoal for tone, watercolour for transparency.',
          'Choosing a medium to suit the subject is itself an assessed decision.',
          'Experimentation should be evidenced: test pieces and swatches show exploration.',
        ],
        facts: [
          { term: 'Medium', definition: 'The material an artist uses, such as paint or graphite' },
          { term: 'Wash', definition: 'A thin, transparent layer of diluted paint' },
          { term: 'Impasto', definition: 'Paint applied thickly so it stands out from the surface' },
          { term: 'Mixed media', definition: 'A work combining more than one material' },
          { term: 'Collage', definition: 'An image built by gluing materials onto a surface' },
          { term: 'Ground', definition: 'The prepared surface a work is made on' },
        ],
        mcqs: [
          {
            q: 'Impasto describes:',
            options: ['Paint applied thickly', 'A very thin wash', 'A type of paper', 'A drawing tool'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Impasto is thick paint that holds the marks of the brush or knife.',
          },
          {
            q: 'A wash is best described as:',
            options: ['A thin transparent layer of diluted paint', 'Thick opaque paint', 'A carving technique', 'A type of printing'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Washes build soft, translucent areas and are typical of watercolour work.',
          },
          {
            q: 'Mixed media work uses:',
            options: ['More than one material', 'Only pencil', 'Only digital tools', 'One colour only'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Mixed media combines materials, for example paint with collage or ink.',
          },
        ],
      },
      {
        number: 3,
        title: 'Researching Artists and Context',
        notes: [
          'Research should connect to your own intentions, not simply describe a famous artist.',
          'Analyse technique, composition and purpose rather than retelling biography.',
          'Context \u2014 when and where a work was made \u2014 explains why it looks as it does.',
        ],
        facts: [
          { term: 'Context', definition: 'The time, place and circumstances in which a work was made' },
          { term: 'Visual analysis', definition: 'Examining how a work uses form, colour and composition' },
          { term: 'Influence', definition: 'The effect one artist\u2019s work has on another\u2019s practice' },
          { term: 'Provenance', definition: 'The history of ownership of an artwork' },
          { term: 'Curator', definition: 'The person who selects and interprets works for an exhibition' },
          { term: 'Commission', definition: 'A work made to a client\u2019s specific request' },
        ],
        mcqs: [
          {
            q: 'Visual analysis focuses on:',
            options: ['How a work uses form, colour and composition', 'The artist\u2019s date of birth', 'The price paid at auction', 'The size of the museum'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Visual analysis examines how the work itself is made and organised.',
          },
          {
            q: 'A commission is:',
            options: ['A work made to a client\u2019s request', 'A critic\u2019s review', 'A museum label', 'A sketchbook page'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Commissions are produced for a specific patron or purpose.',
          },
          {
            q: 'Why does context matter when researching an artwork?',
            options: ['It explains the choices and constraints behind the work', 'It proves the work is valuable', 'It replaces the need to look closely', 'It identifies the frame'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Knowing the period, patron and purpose clarifies why the artist made those decisions.',
          },
        ],
      },
    ],
  },
  {
    title: 'Exploring Ideas and Composition',
    overview:
      'Looking becomes making. This unit covers the elements of art, how colour behaves, and how a personal theme is developed and refined across a series of studies.',
    objectives: [
      'Compose images using the elements and principles of art.',
      'Apply colour theory deliberately.',
      'Develop a personal theme through iterative studies.',
    ],
    examTip:
      'Show development, not just outcomes. A page of variations around one idea demonstrates AO2 and AO3 far better than three unrelated finished pieces.',
    chapters: [
      {
        number: 4,
        title: 'The Elements of Art and Composition',
        notes: [
          'The elements are line, shape, form, tone, texture, colour and space.',
          'Composition arranges those elements using balance, contrast, rhythm and emphasis.',
          'The rule of thirds places the focal point off-centre for a more dynamic image.',
        ],
        facts: [
          { term: 'Elements of art', definition: 'The basic visual components: line, shape, form, tone, texture, colour and space' },
          { term: 'Balance', definition: 'The distribution of visual weight in a composition' },
          { term: 'Emphasis', definition: 'Making one area the focal point of a work' },
          { term: 'Rule of thirds', definition: 'Placing key elements on a grid that divides the image into thirds' },
          { term: 'Negative space', definition: 'The empty area around and between subjects' },
          { term: 'Rhythm', definition: 'Repeated elements that create visual movement' },
        ],
        mcqs: [
          {
            q: 'Negative space is:',
            options: ['The area around and between subjects', 'Dark shadow only', 'The paper margin', 'A grey colour'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Negative space is the shaped emptiness that defines the subject.',
          },
          {
            q: 'Emphasis in a composition makes an area:',
            options: ['The focal point', 'Invisible', 'Perfectly symmetrical', 'Lighter in tone only'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Emphasis draws the viewer\u2019s eye to the most important part of the image.',
          },
          {
            q: 'The rule of thirds suggests placing key elements:',
            options: ['Off-centre on a thirds grid', 'Exactly in the middle', 'Only at the corners', 'Along the bottom edge'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Placing subjects on a thirds intersection usually creates a more engaging composition.',
          },
        ],
      },
      {
        number: 5,
        title: 'Colour Theory and Practice',
        notes: [
          'Primary colours mix to make secondary colours; complementary colours sit opposite on the wheel.',
          'Warm colours appear to advance and cool colours to recede.',
          'Value describes lightness, and saturation describes intensity of colour.',
        ],
        facts: [
          { term: 'Primary colour', definition: 'A colour that cannot be mixed from others, such as red' },
          { term: 'Complementary colours', definition: 'Colours opposite each other on the colour wheel' },
          { term: 'Analogous colours', definition: 'Colours next to each other on the colour wheel' },
          { term: 'Hue', definition: 'The name of a colour on the colour wheel' },
          { term: 'Saturation', definition: 'The intensity or purity of a colour' },
          { term: 'Tint', definition: 'A colour lightened by adding white' },
        ],
        mcqs: [
          {
            q: 'A tint is made by adding:',
            options: ['White', 'Black', 'Grey', 'A complementary colour'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Adding white lightens a colour to create a tint; adding black creates a shade.',
          },
          {
            q: 'Analogous colours are:',
            options: ['Next to each other on the colour wheel', 'Opposite each other', 'Always black and white', 'Only primary colours'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Analogous colours sit side by side and produce harmonious schemes.',
          },
          {
            q: 'Saturation describes:',
            options: ['The intensity of a colour', 'The lightness of a colour', 'The name of a colour', 'The size of a brush'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Saturation is how pure or intense a colour appears.',
          },
        ],
      },
      {
        number: 6,
        title: 'Developing a Personal Theme',
        notes: [
          'A personal theme should be broad enough to sustain a portfolio but focused enough to direct decisions.',
          'Development means refining: cropping, recombining and testing variations rather than repeating.',
          'Refining an idea should show judgement about what to keep and what to discard.',
        ],
        facts: [
          { term: 'Development', definition: 'Refining an idea through a series of related studies' },
          { term: 'Iteration', definition: 'Repeating a process with changes to improve the outcome' },
          { term: 'Study', definition: 'A preparatory work exploring an idea or technique' },
          { term: 'Motif', definition: 'A recurring visual element used across a body of work' },
          { term: 'Thumbnail sketch', definition: 'A small, quick drawing used to test composition' },
          { term: 'Refinement', definition: 'Improving a work by adjusting detail and composition' },
        ],
        mcqs: [
          {
            q: 'A thumbnail sketch is used to:',
            options: ['Test composition quickly', 'Replace the final piece', 'Record only colour', 'Sign the work'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Small rough sketches let you try out arrangements before committing.',
          },
          {
            q: 'Development in a portfolio is shown by:',
            options: ['A series of related studies that change and improve', 'One finished outcome', 'Copying an artist exactly', 'Using more colours each time'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Development is the visible sequence of refinement from initial idea to resolved work.',
          },
          {
            q: 'A motif is:',
            options: ['A recurring visual element', 'A type of frame', 'A gallery wall', 'A pencil grade'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'A motif repeats across a body of work and gives it coherence.',
          },
        ],
      },
    ],
  },
  {
    title: 'Areas of Study',
    overview:
      'Cambridge sets out four broad areas \u2014 painting and related media, graphic communication, three-dimensional design, and photography. Each has its own conventions, materials and ways of making meaning.',
    objectives: [
      'Describe the conventions of each area of study.',
      'Select materials and processes suited to a chosen area.',
      'Explain how meaning is communicated in each area.',
    ],
    examTip:
      'Justify the area of study you chose. "I chose graphic communication because the brief required legible type and a clear message" is a marked judgement.',
    chapters: [
      {
        number: 7,
        title: 'Painting and Related Media',
        notes: [
          'Painting covers oils, acrylics, watercolour and mixed media two-dimensional work.',
          'Layering, glazing and scumbling build depth and surface.',
          'Composition and colour carry most of the expressive weight in painting.',
        ],
        facts: [
          { term: 'Glazing', definition: 'Applying thin transparent layers of paint over dried layers' },
          { term: 'Scumbling', definition: 'Dragging a thin, dry layer of light paint over a darker one' },
          { term: 'Underpainting', definition: 'A first layer that establishes tone before detail' },
          { term: 'Palette knife', definition: 'A blade used to apply or scrape paint' },
          { term: 'Chiaroscuro', definition: 'Strong contrast between light and dark to model form' },
          { term: 'Composition', definition: 'The arrangement of elements within a picture' },
        ],
        mcqs: [
          {
            q: 'Chiaroscuro uses:',
            options: ['Strong contrast between light and dark', 'Only pastel colours', 'Flat areas of colour', 'Photographic reference only'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Chiaroscuro models form and drama through dramatic light and shadow.',
          },
          {
            q: 'Glazing means applying:',
            options: ['Thin transparent layers over dried paint', 'Thick opaque paint', 'Collage materials', 'Charcoal dust'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Glazes build luminous depth because lower layers remain visible.',
          },
          {
            q: 'An underpainting is used to:',
            options: ['Establish tone before detail', 'Sign the work', 'Frame the canvas', 'Clean brushes'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The underpainting blocks in values so later layers can be judged against it.',
          },
        ],
      },
      {
        number: 8,
        title: 'Graphic Communication and Typography',
        notes: [
          'Graphic communication solves a visual problem: identity, layout, packaging or information.',
          'Typography carries meaning through typeface choice, hierarchy and spacing.',
          'Clarity and legibility are the primary criteria, with expression secondary.',
        ],
        facts: [
          { term: 'Typography', definition: 'The design and arrangement of type' },
          { term: 'Hierarchy', definition: 'Ordering text so the most important message is read first' },
          { term: 'Logo', definition: 'A symbol or mark that identifies a brand' },
          { term: 'Grid', definition: 'A structure of columns and margins that organises a layout' },
          { term: 'Kerning', definition: 'The spacing between individual letters' },
          { term: 'Brand identity', definition: 'The consistent visual language of an organisation' },
        ],
        mcqs: [
          {
            q: 'Kerning refers to:',
            options: ['Spacing between individual letters', 'The size of a heading', 'The colour of type', 'The paper weight'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Kerning adjusts the space between pairs of letters to keep spacing even.',
          },
          {
            q: 'Visual hierarchy in a layout ensures that:',
            options: ['The most important message is seen first', 'Every element is the same size', 'Only images are used', 'Text is always centred'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Hierarchy guides the reader through a design in order of importance.',
          },
          {
            q: 'A grid in graphic design is used to:',
            options: ['Organise elements consistently across a layout', 'Print photographs', 'Mix colours', 'Carve letterforms'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Grids give layouts structure and consistency across pages.',
          },
        ],
      },
      {
        number: 9,
        title: 'Three-Dimensional Design and Photography',
        notes: [
          'Three-dimensional work is judged on form, structure, scale, surface and function.',
          'Photography depends on light, viewpoint, framing and editing choices.',
          'Both areas require recording and developing ideas just as painting does.',
        ],
        facts: [
          { term: 'Form', definition: 'A three-dimensional shape with volume' },
          { term: 'Armature', definition: 'An internal frame that supports a sculptural form' },
          { term: 'Maquette', definition: 'A small-scale model used to test a design' },
          { term: 'Aperture', definition: 'The lens opening that controls light and depth of field' },
          { term: 'Depth of field', definition: 'The range of distance that appears sharp in a photograph' },
          { term: 'Framing', definition: 'Choosing what to include and exclude within the frame' },
        ],
        mcqs: [
          {
            q: 'A maquette is:',
            options: ['A small-scale model used to test a design', 'A photographic print', 'A type of brush', 'A gallery label'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Maquettes let designers test proportion and structure before making full size.',
          },
          {
            q: 'Depth of field describes:',
            options: ['The range of distance that appears sharp', 'The brightness of a print', 'The size of the paper', 'The number of photographs taken'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'A wide aperture narrows depth of field; a small aperture widens it.',
          },
          {
            q: 'An armature is used to:',
            options: ['Support a sculptural form internally', 'Cut clay', 'Frame a photograph', 'Mix plaster'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'An armature holds the weight of a soft material so the form can stand.',
          },
        ],
      },
    ],
  },
  {
    title: 'Presenting and Evaluating',
    overview:
      'Art & Design is assessed on what you can show, not only what you can make. This unit covers the portfolio, the externally set assignment and how to evaluate and annotate your work convincingly.',
    objectives: [
      'Select and sequence work for a portfolio.',
      'Plan and complete an externally set assignment.',
      'Evaluate your own work against intentions and assessment objectives.',
    ],
    examTip:
      'Select ruthlessly. Eight strong pages that show a clear journey beat twenty pages of unfinished experiments with no resolution.',
    chapters: [
      {
        number: 10,
        title: 'Creating a Portfolio',
        notes: [
          'The portfolio is assessed on the whole journey: recording, exploring, developing and presenting.',
          'Selection matters \u2014 keep work that shows progression and discard repetition.',
          'Presentation should make the sequence of thinking easy to follow.',
        ],
        facts: [
          { term: 'Portfolio', definition: 'A curated body of work showing a project from start to finish' },
          { term: 'Selection', definition: 'Choosing the strongest work for assessment' },
          { term: 'Sequencing', definition: 'Ordering work so the development of ideas is clear' },
          { term: 'Annotation', definition: 'Written notes explaining decisions and reflections' },
          { term: 'Resolution', definition: 'The final resolved outcome of a project' },
          { term: 'Assessment objective', definition: 'One of the four criteria the examiner marks against' },
        ],
        mcqs: [
          {
            q: 'Annotation in a portfolio should:',
            options: ['Explain decisions, methods and reflections', 'Describe the weather', 'Copy the artist\u2019s biography', 'List the materials used only'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Annotation explains your thinking so the examiner can follow your decisions.',
          },
          {
            q: 'Sequencing work in a portfolio matters because it:',
            options: ['Makes the development of ideas clear', 'Fills more pages', 'Hides weak pieces', 'Changes the marks available'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'A clear sequence demonstrates exploration and refinement across the project.',
          },
          {
            q: 'A resolved outcome is:',
            options: ['The final completed piece', 'The first sketch', 'A research page', 'An artist study'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Resolution is the point at which the project reaches a finished conclusion.',
          },
        ],
      },
      {
        number: 11,
        title: 'The Externally Set Assignment',
        notes: [
          'The externally set assignment begins with a set theme and weeks of preparatory study.',
          'Preparatory work should mirror the portfolio process: record, explore, develop.',
          'The supervised period is limited, so planning and rehearsal matter.',
        ],
        facts: [
          { term: 'Externally set assignment', definition: 'The exam board\u2019s themed task with a supervised making period' },
          { term: 'Preparatory study', definition: 'Work done in advance to prepare for the supervised period' },
          { term: 'Starting point', definition: 'The theme or stimulus given by the exam board' },
          { term: 'Supervised period', definition: 'The timed session in which the final piece is made' },
          { term: 'Time management', definition: 'Planning stages so the outcome is finished within the limit' },
          { term: 'Rehearsal', definition: 'Practising techniques before the timed session' },
        ],
        mcqs: [
          {
            q: 'Preparatory study for the externally set assignment should:',
            options: ['Record, explore and develop ideas before the timed session', 'Be done only during the timed session', 'Repeat one sketch several times', 'Copy the exam paper'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Preparation carries most of the marks, so the process must be evidenced in advance.',
          },
          {
            q: 'The main risk in the supervised period is:',
            options: ['Running out of time before resolving the work', 'Having too many materials', 'Using a sketchbook', 'Reading the theme'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Because time is fixed, rehearsing the stages protects the outcome.',
          },
          {
            q: 'The starting point of an externally set assignment is:',
            options: ['The theme given by the exam board', 'A gallery visit', 'Your sketchbook cover', 'The final piece'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Candidates respond to a theme published in advance of the supervised session.',
          },
        ],
      },
      {
        number: 12,
        title: 'Evaluating and Annotating Your Work',
        notes: [
          'Evaluation judges your work against your original intentions, not against other students.',
          'Use the assessment objectives as headings to check coverage.',
          'Honest reflection on weakness, with a clear next step, scores better than vague praise.',
        ],
        facts: [
          { term: 'Evaluation', definition: 'Judging how far a work meets its intentions' },
          { term: 'Intention', definition: 'What you set out to achieve in a piece' },
          { term: 'Self-assessment', definition: 'Judging your own work against given criteria' },
          { term: 'Formative feedback', definition: 'Advice given during a project to guide improvement' },
          { term: 'Critical judgement', definition: 'An informed opinion supported by visual evidence' },
          { term: 'Next step', definition: 'A specific improvement to carry into future work' },
        ],
        mcqs: [
          {
            q: 'A strong evaluation judges work against:',
            options: ['Your stated intentions and the assessment objectives', 'Other students\u2019 work', 'The price of materials', 'The size of the piece'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Evaluation measures achievement against your own aims and the marking criteria.',
          },
          {
            q: 'Formative feedback is given:',
            options: ['During a project to guide improvement', 'Only after results are published', 'By the examiner at the end', 'By other schools'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Formative feedback is ongoing advice that shapes work while it is still being made.',
          },
          {
            q: 'The best "next step" in an evaluation is:',
            options: ['A specific, achievable improvement', 'A general wish to do better', 'A new project entirely', 'A comment about the weather'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Specific next steps show reflective thinking you can act on.',
          },
          {
            q: 'Critical judgement in art means:',
            options: ['An informed opinion supported by visual evidence', 'Saying you dislike the work', 'Listing the materials used', 'Copying a gallery caption'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'A critical judgement is backed by close reference to what can be seen in the work.',
          },
        ],
      },
    ],
  },
];
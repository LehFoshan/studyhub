import type { MathSectionSeed } from './types';

export const mathSection5: MathSectionSeed = {
  section: 5,
  title: 'Geometry',
  overview:
    'Angle facts, polygons, area, circles, similarity, transformations and 3D solids. Diagrams are working documents here \u2014 mark every known value on them.',
  objectives: [
    'Use angle facts in straight lines, triangles, parallel lines and polygons.',
    'Calculate area, perimeter, volume and surface area of 2D and 3D shapes.',
    'Describe transformations fully and use similarity scale factors.',
    'Read and construct scale drawings, loci and bearings.',
  ],
  examTip:
    'Give a reason for every angle you state. "Angles on a straight line sum to 180\u00b0" earns the mark that a bare number does not.',
  subtopics: [
    {
      title: 'Angle Basics',
      level: 'Level 1-3',
      notes: [
        'Angles on a straight line add to 180\u00b0; angles around a point add to 360\u00b0.',
        'Vertically opposite angles are equal.',
        'Angles in a triangle add to 180\u00b0.',
      ],
      mcqs: [
        {
          q: 'Two angles on a straight line are 73\u00b0 and x. What is x?',
          options: ['107\u00b0', '73\u00b0', '17\u00b0', '287\u00b0'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Angles on a straight line sum to 180\u00b0, so x = 180 \u2212 73 = 107\u00b0.',
        },
        {
          q: 'What do angles around a point add up to?',
          options: ['360\u00b0', '180\u00b0', '90\u00b0', '270\u00b0'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'A full turn is 360\u00b0, so angles meeting at a point sum to 360\u00b0.',
        },
      ],
    },
    {
      title: 'Geometry Problems',
      level: 'Level 1-3',
      notes: [
        'Break a complex diagram into simple angle facts you can name.',
        'Work out angles you can find, then use them to reach the target angle.',
        'Give a reason for each step, not just the arithmetic.',
      ],
      mcqs: [
        {
          q: 'In a triangle, two angles are 62\u00b0 and 47\u00b0. What is the third angle?',
          options: ['71\u00b0', '109\u00b0', '251\u00b0', '81\u00b0'],
          answer: 0,
          difficulty: 'easy',
          explanation: '180 \u2212 (62 + 47) = 180 \u2212 109 = 71\u00b0.',
        },
        {
          q: 'A triangle has angles in the ratio 2 : 3 : 4. What is the largest angle?',
          options: ['80\u00b0', '60\u00b0', '40\u00b0', '90\u00b0'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'There are 9 parts sharing 180\u00b0, so one part is 20\u00b0 and the largest is 4 \u00d7 20 = 80\u00b0.',
        },
      ],
    },
    {
      title: 'Corresponding and Alternate Angles',
      level: 'Level 4-5',
      notes: [
        'With parallel lines, corresponding angles are equal (same position at each intersection).',
        'Alternate angles are equal and form a Z-shape.',
        'Co-interior angles sum to 180\u00b0 and form a C-shape.',
      ],
      mcqs: [
        {
          q: 'Two parallel lines are cut by a transversal. One alternate angle is 65\u00b0. What is the other?',
          options: ['65\u00b0', '115\u00b0', '25\u00b0', '295\u00b0'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Alternate angles are equal, so the other angle is also 65\u00b0.',
        },
        {
          q: 'Co-interior angles between parallel lines add to:',
          options: ['180\u00b0', '360\u00b0', '90\u00b0', 'equal each other'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Co-interior (allied) angles are supplementary, summing to 180\u00b0.',
        },
      ],
    },
    {
      title: '2D Shapes and Quadrilaterals',
      level: 'Level 1-3',
      notes: [
        'Angles in any quadrilateral add to 360\u00b0.',
        'A parallelogram has opposite sides parallel and opposite angles equal.',
        'A rhombus has four equal sides; a trapezium has exactly one pair of parallel sides.',
      ],
      mcqs: [
        {
          q: 'What do the interior angles of a quadrilateral add up to?',
          options: ['360\u00b0', '180\u00b0', '540\u00b0', '270\u00b0'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'A quadrilateral can be split into two triangles, giving 2 \u00d7 180 = 360\u00b0.',
        },
        {
          q: 'Which shape has exactly one pair of parallel sides?',
          options: ['Trapezium', 'Parallelogram', 'Rhombus', 'Square'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'A trapezium has one pair of parallel sides; the others have two.',
        },
      ],
    },
    {
      title: 'Interior and Exterior Angles',
      level: 'Level 4-5',
      notes: [
        'Interior angles of an n-sided polygon sum to (n \u2212 2) \u00d7 180\u00b0.',
        'Exterior angles of any polygon sum to 360\u00b0, so each is 360\u00b0 \u00f7 n for a regular polygon.',
        'Interior + exterior = 180\u00b0 at each vertex.',
      ],
      mcqs: [
        {
          q: 'A regular polygon has each interior angle equal to 150\u00b0. How many sides does it have?',
          options: ['12', '10', '8', '15'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Each exterior angle is 30\u00b0, so n = 360 \u00f7 30 = 12.',
        },
        {
          q: 'What is the interior angle sum of a hexagon?',
          options: ['720\u00b0', '540\u00b0', '900\u00b0', '360\u00b0'],
          answer: 0,
          difficulty: 'medium',
          explanation: '(6 \u2212 2) \u00d7 180 = 4 \u00d7 180 = 720\u00b0.',
        },
      ],
    },
    {
      title: 'Symmetry',
      level: 'Level 1-3',
      notes: [
        'A line of symmetry folds the shape onto itself exactly.',
        'Rotational symmetry counts how many times a shape fits onto itself in a full turn.',
        'The order of rotational symmetry of a square is 4; an equilateral triangle is 3.',
      ],
      mcqs: [
        {
          q: 'How many lines of symmetry does an equilateral triangle have?',
          options: ['3', '1', '2', '6'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'One line through each vertex and the midpoint of the opposite side gives 3 lines.',
        },
        {
          q: 'What is the order of rotational symmetry of a rectangle (not a square)?',
          options: ['2', '1', '4', '0'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'A rectangle fits onto itself twice in a full turn, at 180\u00b0 and 360\u00b0.',
        },
      ],
    },
    {
      title: 'Areas of Shapes (Foundation)',
      level: 'Level 4-5',
      notes: [
        'Rectangle area = length \u00d7 width; triangle area = \u00bd \u00d7 base \u00d7 perpendicular height.',
        'Parallelogram area = base \u00d7 perpendicular height.',
        'The height must be perpendicular to the base, not the slant side.',
      ],
      mcqs: [
        {
          q: 'Find the area of a triangle with base 9 cm and perpendicular height 4 cm.',
          options: ['18 cm\u00b2', '36 cm\u00b2', '13 cm\u00b2', '26 cm\u00b2'],
          answer: 0,
          difficulty: 'easy',
          explanation: '\u00bd \u00d7 9 \u00d7 4 = 18 cm\u00b2.',
        },
        {
          q: 'Find the area of a parallelogram with base 7 cm and perpendicular height 5 cm.',
          options: ['35 cm\u00b2', '17.5 cm\u00b2', '24 cm\u00b2', '12 cm\u00b2'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Area = base \u00d7 height = 7 \u00d7 5 = 35 cm\u00b2.',
        },
      ],
    },
    {
      title: 'Areas of Shapes (Higher)',
      level: 'Level 6-7',
      notes: [
        'Trapezium area = \u00bd \u00d7 (a + b) \u00d7 height, where a and b are the parallel sides.',
        'Split compound shapes into rectangles, triangles and trapezia.',
        'Subtract a cut-out region rather than trying to measure round it.',
      ],
      mcqs: [
        {
          q: 'Find the area of a trapezium with parallel sides 6 cm and 10 cm and height 4 cm.',
          options: ['32 cm\u00b2', '24 cm\u00b2', '40 cm\u00b2', '16 cm\u00b2'],
          answer: 0,
          difficulty: 'medium',
          explanation: '\u00bd \u00d7 (6 + 10) \u00d7 4 = 32 cm\u00b2.',
        },
        {
          q: 'A rectangle 10 cm by 8 cm has a 3 cm by 2 cm hole cut out. What is the remaining area?',
          options: ['74 cm\u00b2', '80 cm\u00b2', '70 cm\u00b2', '77 cm\u00b2'],
          answer: 0,
          difficulty: 'medium',
          explanation: '80 \u2212 6 = 74 cm\u00b2.',
        },
      ],
    },
    {
      title: 'Circles',
      level: 'Level 4-5',
      notes: [
        'Area = \u03c0r\u00b2 and circumference = 2\u03c0r (or \u03c0d).',
        'Halve the diameter before using the radius formulas.',
        'Give answers to the accuracy requested and include units.',
      ],
      mcqs: [
        {
          q: 'Find the area of a circle with radius 7 cm, to 2 decimal places.',
          options: ['153.94 cm\u00b2', '43.98 cm\u00b2', '49 cm\u00b2', '21.99 cm\u00b2'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Area = \u03c0 \u00d7 7\u00b2 = 49\u03c0 \u2248 153.94 cm\u00b2.',
        },
        {
          q: 'A circle has diameter 10 cm. What is its circumference in terms of \u03c0?',
          options: ['10\u03c0 cm', '5\u03c0 cm', '25\u03c0 cm', '20\u03c0 cm'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Circumference = \u03c0d = 10\u03c0 cm.',
        },
      ],
    },
    {
      title: 'Perimeter',
      level: 'Level 4-5',
      notes: [
        'Perimeter is the total distance around the outside, in linear units.',
        'For composite shapes, add only the exposed edges.',
        'For a sector, add the arc to the two radii.',
      ],
      mcqs: [
        {
          q: 'A rectangle is 12 cm by 5 cm. What is its perimeter?',
          options: ['34 cm', '60 cm', '17 cm', '24 cm'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Perimeter = 2(12 + 5) = 34 cm.',
        },
        {
          q: 'The perimeter of a sector includes:',
          options: ['The arc and two radii', 'The arc only', 'Two arcs', 'The arc and the diameter'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'The boundary is the arc plus the two straight radii.',
        },
      ],
    },
    {
      title: 'Circle Theorems',
      level: 'Level 6-7',
      notes: [
        'The angle in a semicircle is 90\u00b0.',
        'The angle at the centre is twice the angle at the circumference on the same arc.',
        'Opposite angles in a cyclic quadrilateral sum to 180\u00b0.',
      ],
      mcqs: [
        {
          q: 'What is the angle in a semicircle?',
          options: ['90\u00b0', '180\u00b0', '45\u00b0', '60\u00b0'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'The angle subtended by a diameter at the circumference is always 90\u00b0.',
        },
        {
          q: 'The angle at the centre is 130\u00b0. What is the angle at the circumference on the same arc?',
          options: ['65\u00b0', '130\u00b0', '260\u00b0', '50\u00b0'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'The angle at the centre is twice the angle at the circumference, so it is 65\u00b0.',
        },
      ],
    },
    {
      title: 'Circle Sectors, Segments and Arcs',
      level: 'Level 4-5',
      notes: [
        'Sector area = angle/360 \u00d7 \u03c0r\u00b2; arc length = angle/360 \u00d7 2\u03c0r.',
        'A segment is a sector minus the triangle formed by the two radii.',
        'Keep \u03c0 in the working until the final line.',
      ],
      mcqs: [
        {
          q: 'A sector has radius 16 cm and angle 140\u00b0. Find its area to 3 significant figures.',
          options: ['313 cm\u00b2', '156 cm\u00b2', '626 cm\u00b2', '101 cm\u00b2'],
          answer: 0,
          difficulty: 'hard',
          explanation: '(140/360) \u00d7 \u03c0 \u00d7 256 = 312.8 \u2248 313 cm\u00b2.',
        },
        {
          q: 'Arc length is calculated as:',
          options: ['angle/360 \u00d7 2\u03c0r', 'angle/360 \u00d7 \u03c0r\u00b2', '2\u03c0r + angle', 'angle \u00d7 r'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'The arc is the same fraction of the circumference as the angle is of 360\u00b0.',
        },
      ],
    },
    {
      title: 'Congruent Shapes',
      level: 'Level 4-5',
      notes: [
        'Congruent shapes are identical in shape and size.',
        'The conditions are SSS, SAS, ASA and RHS.',
        'Similar shapes have equal angles but can differ in size.',
      ],
      mcqs: [
        {
          q: 'Which of these is NOT a condition for congruent triangles?',
          options: ['AAA', 'SSS', 'SAS', 'RHS'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'AAA fixes the shape but not the size, so it only proves similarity.',
        },
        {
          q: 'Congruent shapes always have:',
          options: ['The same size and shape', 'The same shape but different size', 'The same area but different shape', 'Equal angles only'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Congruence means identical in both shape and size.',
        },
      ],
    },
    {
      title: 'Similar Shapes (Foundation)',
      level: 'Level 4-5',
      notes: [
        'Find the scale factor by dividing a length on the image by the matching length on the object.',
        'Multiply or divide by the scale factor to find unknown lengths.',
        'Corresponding angles are equal in similar shapes.',
      ],
      mcqs: [
        {
          q: 'Two similar triangles have corresponding sides 4 cm and 10 cm. What is the scale factor?',
          options: ['2.5', '0.4', '6', '14'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Scale factor = 10 \u00f7 4 = 2.5.',
        },
        {
          q: 'A model uses a scale of 1 : 50. A real length of 15 m is how long on the model?',
          options: ['30 cm', '3 cm', '300 cm', '75 cm'],
          answer: 0,
          difficulty: 'hard',
          explanation: '15 m = 1500 cm, and 1500 \u00f7 50 = 30 cm.',
        },
      ],
    },
    {
      title: 'Similar Shapes (Area and Volume)',
      level: 'Level 6-7',
      notes: [
        'Lengths scale by k, areas by k\u00b2 and volumes by k\u00b3.',
        'Find k from a pair of corresponding lengths before touching area or volume.',
        'Two similar solids with heights 31 cm and 18.6 cm have k = 5/3.',
      ],
      mcqs: [
        {
          q: 'Two similar shapes have a length scale factor of 3. What is the area scale factor?',
          options: ['9', '3', '27', '6'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Area scales by k\u00b2 = 3\u00b2 = 9.',
        },
        {
          q: 'Two similar solids have heights 31 cm and 18.6 cm. The difference in volume is 735 cm\u00b3. Find the volume of the larger solid.',
          options: ['937.5 cm\u00b3', '735 cm\u00b3', '1200 cm\u00b3', '850 cm\u00b3'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'k = 31 \u00f7 18.6 = 5/3, so volumes are in ratio 125 : 27. The difference of 98 parts is 735, so one part is 7.5 and the larger volume is 125 \u00d7 7.5 = 937.5 cm\u00b3.',
        },
      ],
    },
    {
      title: 'Transformations',
      level: 'Level 4-5',
      notes: [
        'Describe a transformation fully: type, plus the centre and scale factor, mirror line, or vector.',
        'Translations are described by a column vector.',
        'Rotations need the centre, angle and direction.',
      ],
      mcqs: [
        {
          q: 'A shape is enlarged with scale factor 3 and centre (0, 1). Name the transformation fully.',
          options: ['Enlargement, centre (0, 1), scale factor 3', 'Translation by 3', 'Rotation 3\u00b0', 'Enlargement only'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'A full description needs the type, centre and scale factor.',
        },
        {
          q: 'A reflection must always state:',
          options: ['The mirror line', 'The centre and angle', 'A column vector', 'The scale factor'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'A reflection is defined by its mirror line.',
        },
      ],
    },
    {
      title: 'Negative Enlargements',
      level: 'Level 6-7',
      notes: [
        'A negative scale factor places the image on the opposite side of the centre.',
        'The image is also inverted through the centre.',
        'Join the centre to each vertex, then extend in the other direction by the scale factor.',
      ],
      mcqs: [
        {
          q: 'An enlargement by scale factor \u22122 about a centre puts the image:',
          options: ['On the opposite side of the centre, twice as far', 'On the same side, twice as far', 'Half the distance away', 'At the centre'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'The negative sign reverses the direction and |2| doubles the distance.',
        },
        {
          q: 'A negative enlargement produces an image that is:',
          options: ['Inverted through the centre', 'Identical in position', 'Always smaller', 'A reflection in the x-axis'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'The image is rotated 180\u00b0 about the centre as part of the mapping.',
        },
      ],
    },
    {
      title: 'Combinations of Transformations',
      level: 'Level 6-7',
      notes: [
        'Apply transformations in the order given, one after another.',
        'Two reflections in parallel lines make a translation.',
        'Two reflections in intersecting lines make a rotation about the intersection.',
      ],
      mcqs: [
        {
          q: 'Two reflections in parallel lines are equivalent to:',
          options: ['A translation', 'A rotation', 'An enlargement', 'A single reflection'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'Reflecting in two parallel lines slides the shape by twice the gap between them.',
        },
        {
          q: 'When applying two transformations, you should:',
          options: ['Do the first transformation, then the second to its image', 'Do them in either order', 'Combine the scale factors only', 'Skip the first'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Apply them in sequence to the resulting image each time.',
        },
      ],
    },
    {
      title: 'Invariant Points',
      level: 'Level 6-7',
      notes: [
        'An invariant point stays exactly where it is after the transformation.',
        'The centre of a rotation or enlargement is always invariant.',
        'Points on the mirror line are invariant under a reflection.',
      ],
      mcqs: [
        {
          q: 'Which point is invariant under an enlargement about (2, 5)?',
          options: ['(2, 5)', '(0, 0)', '(5, 2)', '(1, 1)'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'The centre of enlargement does not move.',
        },
        {
          q: 'Points on the mirror line under a reflection are:',
          options: ['Invariant', 'Moved by the vector', 'Rotated', 'Enlarged'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'A point on the mirror line maps onto itself.',
        },
      ],
    },
    {
      title: '3D Shapes, Faces, Edges and Vertices',
      level: 'Level 1-3',
      notes: [
        'A face is a flat surface, an edge is where two faces meet, and a vertex is a corner.',
        'Euler\u2019s formula: Faces + Vertices \u2212 Edges = 2.',
        'A cuboid has 6 faces, 12 edges and 8 vertices.',
      ],
      mcqs: [
        {
          q: 'How many edges does a cube have?',
          options: ['12', '6', '8', '24'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'A cube has 12 edges, 6 faces and 8 vertices, and 6 + 8 \u2212 12 = 2.',
        },
        {
          q: 'A shape has 5 faces and 6 vertices. How many edges does it have?',
          options: ['9', '11', '16', '3'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'F + V \u2212 E = 2 gives 5 + 6 \u2212 E = 2, so E = 9.',
        },
      ],
    },
    {
      title: 'Volume of 3D Shapes',
      level: 'Level 4-5',
      notes: [
        'Volume of a prism = cross-sectional area \u00d7 length.',
        'Cylinder: \u03c0r\u00b2h; cone: \u2153\u03c0r\u00b2h; sphere: 4/3\u03c0r\u00b3.',
        'Cube the units when the lengths are in cm (cm\u00b3).',
      ],
      mcqs: [
        {
          q: 'Find the volume of a sphere of radius 3 cm, to 1 decimal place.',
          options: ['113.1 cm\u00b3', '28.3 cm\u00b3', '84.8 cm\u00b3', '36.0 cm\u00b3'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'V = 4/3 \u00d7 \u03c0 \u00d7 27 = 36\u03c0 \u2248 113.1 cm\u00b3.',
        },
        {
          q: 'A cylinder has radius 8 cm and volume 3892 cm\u00b3. Find its height to 1 decimal place.',
          options: ['19.4 cm', '15.5 cm', '24.0 cm', '12.1 cm'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'h = V \u00f7 (\u03c0r\u00b2) = 3892 \u00f7 (64\u03c0) \u2248 19.4 cm.',
        },
      ],
    },
    {
      title: 'Surface Area of 3D Shapes',
      level: 'Level 4-5',
      notes: [
        'Total surface area is the sum of the areas of every face.',
        'Cylinder: 2\u03c0r\u00b2 + 2\u03c0rh; curved surface alone is 2\u03c0rh.',
        'A prism has two identical end faces plus the rectangles around the side.',
      ],
      mcqs: [
        {
          q: 'Find the curved surface area of a cylinder with radius 5 cm and height 10 cm, to 1 decimal place.',
          options: ['314.2 cm\u00b2', '157.1 cm\u00b2', '628.3 cm\u00b2', '78.5 cm\u00b2'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Curved surface area = 2\u03c0rh = 2 \u00d7 \u03c0 \u00d7 5 \u00d7 10 = 100\u03c0 \u2248 314.2 cm\u00b2.',
        },
        {
          q: 'The total surface area of a cube with side 4 cm is:',
          options: ['96 cm\u00b2', '64 cm\u00b2', '24 cm\u00b2', '16 cm\u00b2'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Six faces of 16 cm\u00b2 each give 96 cm\u00b2.',
        },
      ],
    },
    {
      title: 'Frustums',
      level: 'Level 6-7',
      notes: [
        'A frustum is a cone or pyramid with the top cut off parallel to the base.',
        'Volume = large cone \u2212 small cone removed.',
        'The removed cone is similar to the original, so use the scale factor on lengths.',
      ],
      mcqs: [
        {
          q: 'A frustum is formed by cutting the top from a cone. Its volume is found by:',
          options: ['Subtracting the small cone from the large cone', 'Averaging the two radii', 'Adding the two cone volumes', 'Multiplying the radii'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'The frustum is what remains after the small similar cone is removed.',
        },
        {
          q: 'The removed cone is similar to the original, so its volume is smaller by the factor:',
          options: ['k\u00b3 for a length scale factor k', 'k', 'k\u00b2', '2k'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Volumes of similar solids scale by the cube of the length scale factor.',
        },
      ],
    },
    {
      title: 'Projections, Plans and Elevations',
      level: 'Level 1-3',
      notes: [
        'A plan is the view from directly above.',
        'The front elevation is the view from the front; the side elevation is the view from the side.',
        'Each view is a 2D drawing of visible edges only.',
      ],
      mcqs: [
        {
          q: 'The plan view of a solid is seen from:',
          options: ['Directly above', 'The front', 'The side', 'Below'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'A plan is the top view looking down.',
        },
        {
          q: 'Which view shows the height and width of an object?',
          options: ['Front elevation', 'Plan', 'Side elevation only', 'None'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'The front elevation shows the object\u2019s width and height.',
        },
      ],
    },
    {
      title: 'Scale Drawings',
      level: 'Level 4-5',
      notes: [
        'A scale of 1 : 50 means 1 cm on the drawing represents 50 cm in real life.',
        'Convert to the same units before multiplying or dividing.',
        'Use a ruler accurately and state the scale in your answer.',
      ],
      mcqs: [
        {
          q: 'On a 1 : 200 drawing, a wall measures 4 cm. What is the real length?',
          options: ['8 m', '80 cm', '8 cm', '80 m'],
          answer: 0,
          difficulty: 'medium',
          explanation: '4 cm \u00d7 200 = 800 cm = 8 m.',
        },
        {
          q: 'A real distance of 300 m is drawn as 5 cm. What is the scale?',
          options: ['1 : 6000', '1 : 60', '1 : 1500', '1 : 300'],
          answer: 0,
          difficulty: 'hard',
          explanation: '300 m = 30,000 cm, and 30,000 \u00f7 5 = 6000, so the scale is 1 : 6000.',
        },
      ],
    },
    {
      title: 'Loci and Construction',
      level: 'Level 4-5',
      notes: [
        'A locus is the set of all points satisfying a rule, drawn as a line or region.',
        'The locus equidistant from two points is the perpendicular bisector.',
        'The locus equidistant from two lines is the angle bisector.',
      ],
      mcqs: [
        {
          q: 'The locus of points equidistant from two fixed points is:',
          options: ['The perpendicular bisector of the line joining them', 'A circle', 'The angle bisector', 'A parallel line'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Every point on the perpendicular bisector is the same distance from both points.',
        },
        {
          q: 'The locus of points a fixed distance from a single point is:',
          options: ['A circle', 'A straight line', 'A parabola', 'Two parallel lines'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'A constant distance from one point traces a circle.',
        },
      ],
    },
    {
      title: 'Bearings',
      level: 'Level 4-5',
      notes: [
        'Bearings are measured clockwise from north and written with three figures.',
        'A bearing is always between 000\u00b0 and 360\u00b0.',
        'The back bearing differs by 180\u00b0.',
      ],
      mcqs: [
        {
          q: 'A bearing of 040\u00b0 is measured:',
          options: ['Clockwise from north', 'Anticlockwise from north', 'Clockwise from east', 'From south'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Bearings always start at north and turn clockwise.',
        },
        {
          q: 'The bearing of B from A is 070\u00b0. What is the bearing of A from B?',
          options: ['250\u00b0', '110\u00b0', '290\u00b0', '070\u00b0'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Add or subtract 180\u00b0: 70 + 180 = 250\u00b0.',
        },
      ],
    },
  ],
};
import type { ScienceUnit } from './science/types';

// Geography — four units, twelve chapters, each with its own fact bank.
// Every chapter expands into a full 15-question quiz in ./science/drills.
export const geographyUnits: ScienceUnit[] = [
  {
    title: 'Rivers, Coasts and Climate',
    overview:
      'Water shapes the land from mountain to sea. Learn the processes of erosion, transport and deposition, then connect them to the weather and climate systems that drive change.',
    objectives: [
      'Explain river processes and landforms.',
      'Explain coastal processes and landforms.',
      'Describe weather, climate and their measurement.',
    ],
    examTip:
      'Describe the process step by step and name the landform it creates. "Erosion by hydraulic action undercuts the bank, forming a plunge pool" earns more than "the waterfall is eroded".',
    chapters: [
      {
        number: 1,
        title: 'River Processes and Landforms',
        notes: [
          'Rivers erode by hydraulic action, abrasion, attrition and solution.',
          'Erosion dominates the upper course; deposition dominates the lower course.',
          'Waterfalls, meanders and deltas each form through a clear sequence of processes.',
        ],
        facts: [
          { term: 'Hydraulic action', definition: 'The force of water prising rock from the river bed and banks' },
          { term: 'Abrasion', definition: 'Rocks carried by a river scraping and wearing the channel' },
          { term: 'Attrition', definition: 'Rocks knocking together and becoming smaller and smoother' },
          { term: 'Solution', definition: 'Water dissolving soluble rock such as limestone' },
          { term: 'Meander', definition: 'A bend in a river formed by erosion and deposition' },
          { term: 'Delta', definition: 'A build-up of sediment where a river slows on entering the sea' },
          { term: 'V-shaped valley', definition: 'A steep-sided valley cut by vertical erosion in the upper course' },
        ],
        mcqs: [
          {
            q: 'Rocks carried by a river scraping and wearing the channel is called:',
            options: ['Abrasion', 'Attrition', 'Hydraulic action', 'Solution'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Abrasion is the wearing of the bed and banks by load carried in the water.',
          },
          {
            q: 'A V-shaped valley is formed mainly by:',
            options: ['Vertical erosion in the upper course', 'Deposition in the lower course', 'Lateral erosion on a floodplain', 'Wave action on the coast'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Vertical erosion in the upper course deepens the channel and creates the V shape.',
          },
        ],
      },
      {
        number: 2,
        title: 'Coastal Processes and Landforms',
        notes: [
          'Waves erode through hydraulic action and abrasion on exposed coasts.',
          'Longshore drift moves sediment along the coast in the direction of the prevailing wind.',
          'Headlands, bays, spits and stacks result from different rates of erosion and deposition.',
        ],
        facts: [
          { term: 'Longshore drift', definition: 'The movement of sediment along a coast by waves in the direction of the prevailing wind' },
          { term: 'Swash', definition: 'The movement of water up a beach after a wave breaks' },
          { term: 'Backwash', definition: 'The movement of water back down the beach' },
          { term: 'Headland', definition: 'A resistant rock sticking out into the sea' },
          { term: 'Bay', definition: 'A curved indentation formed where softer rock is eroded faster' },
          { term: 'Spit', definition: 'A ridge of sand extending from the land into the sea' },
          { term: 'Stack', definition: 'An isolated pillar of rock left after an arch collapses' },
        ],
        mcqs: [
          {
            q: 'Longshore drift moves sediment along a coast:',
            options: ['In the direction of the prevailing wind', 'Out to deep water', 'Straight up the beach only', 'Away from the sea only'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Waves approach at an angle and drift sediment along the shore in the prevailing wind direction.',
          },
          {
            q: 'A spit is formed mainly by:',
            options: ['Deposition where the coastline changes direction', 'Vertical erosion of a headland', 'Volcanic activity', 'The collapse of a stack'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Sediment deposited where the coast turns creates a ridge extending into the sea.',
          },
        ],
      },
      {
        number: 3,
        title: 'Weather and Climate',
        notes: [
          'Weather is short-term; climate is the average weather over 30 years or more.',
          'Air pressure, wind, temperature and rainfall are the core weather measurements.',
          'A climate graph shows average monthly temperature and rainfall.',
        ],
        facts: [
          { term: 'Weather', definition: 'The state of the atmosphere at a place over a short period' },
          { term: 'Climate', definition: 'The average weather of a place over 30 years or more' },
          { term: 'Air pressure', definition: 'The weight of the air pressing on the Earth\u2019s surface' },
          { term: 'Humidity', definition: 'The amount of water vapour in the air' },
          { term: 'Relief rainfall', definition: 'Rain caused by moist air rising over high land' },
          { term: 'Convectional rainfall', definition: 'Rain caused by hot air rising and cooling on summer days' },
          { term: 'Climate graph', definition: 'A graph of average monthly temperature and rainfall' },
        ],
        mcqs: [
          {
            q: 'The average weather of a place over 30 years is its:',
            options: ['Climate', 'Weather', 'Humidity', 'Pressure'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Climate is the long-term average; weather is the short-term state.',
          },
          {
            q: 'Rain caused by moist air rising over mountains is:',
            options: ['Relief rainfall', 'Convectional rainfall', 'Frontal rainfall', 'Acid rain'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Air forced to rise over high ground cools and condenses, giving relief rainfall.',
          },
        ],
      },
    ],
  },
  {
    title: 'Tectonics and Landscapes',
    overview:
      'The Earth\u2019s crust is mobile. Plate boundaries build mountains and trigger earthquakes and volcanoes, while weathering and soils shape the landscape between events.',
    objectives: [
      'Explain plate tectonics and boundary types.',
      'Describe the effects of earthquakes and volcanoes.',
      'Explain weathering and soil formation.',
    ],
    examTip:
      'Link each hazard effect to a cause. Say why buildings collapsed or why a tsunami formed, rather than listing impacts without explanation.',
    chapters: [
      {
        number: 4,
        title: 'Plate Tectonics',
        notes: [
          'The Earth\u2019s crust is broken into plates moving on the mantle.',
          'At divergent boundaries plates move apart and new crust forms; at convergent boundaries plates collide.',
          'A transform boundary sees plates slide past each other, causing earthquakes.',
        ],
        facts: [
          { term: 'Tectonic plate', definition: 'A large slab of the Earth\u2019s crust that moves slowly over the mantle' },
          { term: 'Divergent boundary', definition: 'A boundary where two plates move apart and new crust forms' },
          { term: 'Convergent boundary', definition: 'A boundary where two plates move towards and collide' },
          { term: 'Transform boundary', definition: 'A boundary where plates slide past one another' },
          { term: 'Subduction', definition: 'One plate sliding beneath another into the mantle' },
          { term: 'Mantle', definition: 'The hot layer beneath the crust where convection currents move' },
          { term: 'Convection current', definition: 'The circular movement of hot mantle rock that drives plate motion' },
        ],
        mcqs: [
          {
            q: 'New crust is created at which boundary?',
            options: ['Divergent', 'Convergent', 'Transform', 'Subduction'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Plates moving apart at a divergent boundary let magma rise and form new crust.',
          },
          {
            q: 'One plate sliding beneath another is called:',
            options: ['Subduction', 'Convection', 'Sedimentation', 'Deposition'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Subduction occurs at convergent boundaries where an oceanic plate sinks into the mantle.',
          },
        ],
      },
      {
        number: 5,
        title: 'Earthquakes and Volcanoes',
        notes: [
          'An earthquake\u2019s focus is underground; the epicentre is the point on the surface above it.',
          'The Richter scale measures earthquake magnitude; the Mercalli scale measures effects.',
          'Volcanoes occur at plate boundaries and at hot spots over rising mantle plumes.',
        ],
        facts: [
          { term: 'Focus', definition: 'The point inside the Earth where an earthquake begins' },
          { term: 'Epicentre', definition: 'The point on the Earth\u2019s surface directly above the focus' },
          { term: 'Richter scale', definition: 'A scale measuring the magnitude of an earthquake' },
          { term: 'Lava', definition: 'Molten rock that has reached the Earth\u2019s surface' },
          { term: 'Magma', definition: 'Molten rock beneath the Earth\u2019s surface' },
          { term: 'Hot spot', definition: 'A location where rising mantle plumes cause volcanism away from plate boundaries' },
          { term: 'Seismometer', definition: 'An instrument that detects and records earthquakes' },
        ],
        mcqs: [
          {
            q: 'The point on the surface directly above an earthquake\u2019s origin is the:',
            options: ['Epicentre', 'Focus', 'Fault', 'Hot spot'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The epicentre is the surface point above the focus, where shaking is usually strongest.',
          },
          {
            q: 'The Richter scale measures an earthquake\u2019s:',
            options: ['Magnitude', 'Effects on people', 'Depth', 'Speed'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Richter measures magnitude; the Mercalli scale measures observed effects.',
          },
        ],
      },
      {
        number: 6,
        title: 'Rocks, Weathering and Soils',
        notes: [
          'Igneous rock forms from cooling magma; sedimentary rock from compacted sediment; metamorphic rock from heat and pressure.',
          'Weathering breaks rock in place; erosion transports the broken material.',
          'Soil forms slowly as weathered rock mixes with humus.',
        ],
        facts: [
          { term: 'Igneous rock', definition: 'Rock formed from cooling magma or lava' },
          { term: 'Sedimentary rock', definition: 'Rock formed from compacted layers of sediment' },
          { term: 'Metamorphic rock', definition: 'Rock changed by heat and pressure' },
          { term: 'Weathering', definition: 'The breakdown of rock where it lies' },
          { term: 'Freeze-thaw weathering', definition: 'Water freezing in cracks and splitting the rock' },
          { term: 'Humus', definition: 'Decayed organic matter that enriches soil' },
          { term: 'Erosion', definition: 'The removal and transport of weathered material' },
        ],
        mcqs: [
          {
            q: 'Rock formed from cooling lava is:',
            options: ['Igneous', 'Sedimentary', 'Metamorphic', 'Organic'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Igneous rock forms when molten material cools and solidifies.',
          },
          {
            q: 'Freeze-thaw weathering breaks rock by:',
            options: ['Water freezing in cracks and expanding', 'Wind carrying sand', 'Acid dissolving limestone', 'Heat melting the rock'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Water expands as it freezes, forcing cracks open and splitting the rock.',
          },
        ],
      },
    ],
  },
  {
    title: 'Population and Settlement',
    overview:
      'People are unevenly spread across the planet. Learn what drives population change, why people migrate, and how towns and cities grow.',
    objectives: [
      'Explain population distribution and change.',
      'Describe the causes and impacts of migration.',
      'Explain urbanisation and settlement patterns.',
    ],
    examTip:
      'Use specific figures and named places. "Population density of 40 per km\u00b2 in the highlands" beats "it is not very crowded".',
    chapters: [
      {
        number: 7,
        title: 'Population Distribution and Change',
        notes: [
          'Population density = population \u00f7 area, usually per square kilometre.',
          'Birth rate and death rate determine natural population change.',
          'A population pyramid shows the age and sex structure of a population.',
        ],
        facts: [
          { term: 'Population density', definition: 'The number of people per square kilometre' },
          { term: 'Birth rate', definition: 'The number of live births per 1,000 people per year' },
          { term: 'Death rate', definition: 'The number of deaths per 1,000 people per year' },
          { term: 'Natural increase', definition: 'Where the birth rate exceeds the death rate' },
          { term: 'Population pyramid', definition: 'A graph showing the age and sex structure of a population' },
          { term: 'Densely populated', definition: 'An area with many people per square kilometre' },
          { term: 'Sparsely populated', definition: 'An area with few people per square kilometre' },
        ],
        mcqs: [
          {
            q: 'Population density is calculated as:',
            options: ['Population \u00f7 area', 'Population \u00d7 area', 'Births \u2212 deaths', 'Population \u00f7 births'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Density divides the number of people by the area they live in.',
          },
          {
            q: 'Natural increase occurs when:',
            options: ['Birth rate is higher than death rate', 'Death rate is higher than birth rate', 'Migration into an area rises', 'Population stays the same'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Natural increase is the excess of births over deaths, ignoring migration.',
          },
        ],
      },
      {
        number: 8,
        title: 'Migration',
        notes: [
          'Migration is the movement of people from one place to another.',
          'Push factors drive people away; pull factors attract them to a new place.',
          'Migration can be voluntary or forced, and internal or international.',
        ],
        facts: [
          { term: 'Migration', definition: 'The movement of people from one place to another to live' },
          { term: 'Push factor', definition: 'A reason that drives people away from a place' },
          { term: 'Pull factor', definition: 'A reason that attracts people to a new place' },
          { term: 'Emigrant', definition: 'A person leaving their country to live elsewhere' },
          { term: 'Immigrant', definition: 'A person arriving in a new country to live' },
          { term: 'Refugee', definition: 'A person forced to flee their country to escape danger' },
          { term: 'Rural-to-urban migration', definition: 'Movement from the countryside to towns and cities' },
        ],
        mcqs: [
          {
            q: 'War or a natural disaster acting to make people leave is a:',
            options: ['Push factor', 'Pull factor', 'Population pyramid', 'Birth rate'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Push factors drive people away from a place; pull factors are attractions elsewhere.',
          },
          {
            q: 'A person forced to flee their country to escape danger is a:',
            options: ['Refugee', 'Tourist', 'Commuter', 'Emigrant'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Refugees are forced migrants fleeing conflict or persecution.',
          },
        ],
      },
      {
        number: 9,
        title: 'Urbanisation and Settlement',
        notes: [
          'Urbanisation is the growth in the proportion of people living in towns and cities.',
          'Settlements are ranked in a hierarchy from hamlet to megacity.',
          'Rapid urban growth in developing countries can create shanty towns and pressure on services.',
        ],
        facts: [
          { term: 'Urbanisation', definition: 'The growth in the proportion of people living in urban areas' },
          { term: 'Megacity', definition: 'A city with a population of over 10 million' },
          { term: 'Settlement hierarchy', definition: 'The ranking of settlements by size and the services they provide' },
          { term: 'Shanty town', definition: 'An area of poor-quality housing built informally in a city' },
          { term: 'Urban sprawl', definition: 'The unplanned spread of a city into surrounding countryside' },
          { term: 'Rural area', definition: 'The countryside, with low population density' },
          { term: 'Sphere of influence', definition: 'The area from which a settlement draws people to its services' },
        ],
        mcqs: [
          {
            q: 'A city with a population of over 10 million is a:',
            options: ['Megacity', 'Megalopolis', 'Metropolis', 'Conurbation'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'A megacity is defined as an urban area with more than 10 million people.',
          },
          {
            q: 'The area from which a settlement draws people to its services is its:',
            options: ['Sphere of influence', 'Urban sprawl', 'Hinterland soil', 'Population density'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Larger settlements have wider spheres of influence because they offer more services.',
          },
        ],
      },
    ],
  },
  {
    title: 'Development and the Environment',
    overview:
      'Development is uneven and pressures the environment. Learn how development is measured, how economic activity is organised, and how resources can be managed sustainably.',
    objectives: [
      'Measure and compare levels of development.',
      'Describe types of economic activity and resource use.',
      'Explain sustainable environmental management.',
    ],
    examTip:
      'Balance economic, social and environmental arguments before concluding. "Evaluate" questions reward a judgement, not a list.',
    chapters: [
      {
        number: 10,
        title: 'Development and Inequality',
        notes: [
          'Development is measured by GDP per capita, the Human Development Index and quality of life indicators.',
          'The development gap is the difference in wealth between richer and poorer countries.',
          'Aid, trade and investment are used to try to reduce inequality.',
        ],
        facts: [
          { term: 'Development', definition: 'The improvement in the quality of life and economy of a country' },
          { term: 'GDP per capita', definition: 'The total value of goods and services produced per person' },
          { term: 'Human Development Index', definition: 'A measure combining income, education and life expectancy' },
          { term: 'Development gap', definition: 'The difference in wealth between rich and poor countries' },
          { term: 'Aid', definition: 'Help given by one country to another to support development' },
          { term: 'Literacy rate', definition: 'The percentage of people who can read and write' },
          { term: 'Standard of living', definition: 'The level of material comfort available to people' },
        ],
        mcqs: [
          {
            q: 'The Human Development Index combines income, education and:',
            options: ['Life expectancy', 'Population density', 'Land area', 'Annual rainfall'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'HDI combines income per capita, education and health (life expectancy).',
          },
          {
            q: 'The development gap is:',
            options: ['The difference in wealth between richer and poorer countries', 'The growth of a megacity', 'A type of migration', 'The height of a river\u2019s banks'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'The development gap describes the inequality in wealth and wellbeing between countries.',
          },
        ],
      },
      {
        number: 11,
        title: 'Economic Activity and Resources',
        notes: [
          'The economy is divided into primary, secondary, tertiary and quaternary sectors.',
          'As a country develops, employment shifts from primary to secondary and tertiary sectors.',
          'Resources such as energy and water are unevenly distributed and affect development.',
        ],
        facts: [
          { term: 'Primary sector', definition: 'Economic activity that extracts raw materials from the earth' },
          { term: 'Secondary sector', definition: 'Economic activity that manufactures goods' },
          { term: 'Tertiary sector', definition: 'Economic activity that provides services' },
          { term: 'Quaternary sector', definition: 'Economic activity based on knowledge, research and information' },
          { term: 'Renewable resource', definition: 'A resource that can be replaced naturally, such as solar or wind' },
          { term: 'Non-renewable resource', definition: 'A resource that cannot be replaced once used, such as coal' },
          { term: 'Resource distribution', definition: 'How a natural resource is spread unevenly across the world' },
        ],
        mcqs: [
          {
            q: 'Farming and mining belong to the:',
            options: ['Primary sector', 'Secondary sector', 'Tertiary sector', 'Quaternary sector'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The primary sector extracts raw materials directly from the earth.',
          },
          {
            q: 'Which is a renewable resource?',
            options: ['Wind', 'Coal', 'Oil', 'Natural gas'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Wind is naturally replaced; fossil fuels cannot be replaced once used.',
          },
        ],
      },
      {
        number: 12,
        title: 'Environmental Management and Sustainability',
        notes: [
          'Sustainability means meeting present needs without harming future generations.',
          'Deforestation, pollution and resource depletion are key environmental pressures.',
          'Management strategies include conservation, renewable energy and recycling.',
        ],
        facts: [
          { term: 'Sustainability', definition: 'Meeting present needs without compromising future generations' },
          { term: 'Deforestation', definition: 'The large-scale removal of forests' },
          { term: 'Conservation', definition: 'Protecting and managing natural environments' },
          { term: 'Pollution', definition: 'Harmful substances released into the environment' },
          { term: 'Recycling', definition: 'Processing waste so it can be used again' },
          { term: 'Resource depletion', definition: 'The using up of natural resources faster than they are replaced' },
          { term: 'Carbon footprint', definition: 'The total greenhouse gases produced by an activity or person' },
        ],
        mcqs: [
          {
            q: 'Sustainability means meeting present needs while:',
            options: ['Protecting the needs of future generations', 'Maximising short-term profit', 'Using all resources quickly', 'Clearing more forest'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Sustainable management balances today\u2019s needs with those of the future.',
          },
          {
            q: 'The large-scale removal of forests is called:',
            options: ['Deforestation', 'Conservation', 'Afforestation', 'Recycling'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Deforestation is the clearing of forest on a large scale, often for farming or logging.',
          },
        ],
      },
    ],
  },
];
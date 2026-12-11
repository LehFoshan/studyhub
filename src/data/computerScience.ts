import type { ScienceUnit } from './science/types';

// Computer Science — four units, twelve chapters. Each chapter carries a fact
// bank that expands into a full 15-question quiz in ./science/drills.
export const computerScienceUnits: ScienceUnit[] = [
  {
    title: 'Data Representation',
    overview:
      'How computers store everything as numbers. Binary, hexadecimal and the encoding of text, images and sound.',
    objectives: [
      'Convert between binary, denary and hexadecimal.',
      'Explain why hexadecimal is used in computing.',
      'Describe how characters, images and sound are encoded.',
    ],
    examTip:
      'Show the place values when converting. Method marks survive a slip in the final digit, but a bare answer does not.',
    chapters: [
      {
        number: 1,
        title: 'Binary and Units',
        notes: [
          'A bit is a single 0 or 1; eight bits make one byte.',
          'Binary is base 2, so each place value doubles from right to left.',
          'A binary shift left multiplies a value by 2 for each place moved.',
        ],
        facts: [
          { term: 'Bit', definition: 'A single binary digit, either 0 or 1' },
          { term: 'Nibble', definition: 'Four bits, half a byte' },
          { term: 'Byte', definition: 'Eight bits, enough to store one character in ASCII' },
          { term: 'Binary', definition: 'Base 2 number system using only 0 and 1' },
          { term: 'Denary', definition: 'The base 10 number system used by people' },
          { term: 'Binary shift', definition: 'Moving binary digits left or right to multiply or divide by powers of 2' },
          { term: 'Overflow', definition: 'When a value is too large to be stored in the available bits' },
        ],
        mcqs: [
          {
            q: 'How many bits are in one byte?',
            options: ['8', '4', '16', '2'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'A byte is eight bits.',
          },
          {
            q: 'What is the denary value of the binary number 1011?',
            options: ['11', '13', '10', '15'],
            answer: 0,
            difficulty: 'medium',
            explanation: '8 + 2 + 1 = 11.',
          },
        ],
      },
      {
        number: 2,
        title: 'Hexadecimal and Conversions',
        notes: [
          'Hexadecimal is base 16, using 0\u20139 then A\u2013F.',
          'Each hex digit represents exactly four binary bits, so it is a compact shorthand.',
          'Two\u2019s complement represents negative numbers by flipping bits and adding one.',
        ],
        facts: [
          { term: 'Hexadecimal', definition: 'A base 16 number system using 0\u20139 and A\u2013F' },
          { term: 'Base 16', definition: 'A number system where each place is a power of 16' },
          { term: 'Two\u2019s complement', definition: 'A method of representing negative numbers in binary' },
          { term: 'Sign bit', definition: 'The leftmost bit, which indicates whether a number is negative' },
          { term: 'ASCII', definition: 'A 7-bit character set covering English letters, digits and symbols' },
          { term: 'Unicode', definition: 'A character set that represents characters from most world languages' },
          { term: 'Hexadecimal colour code', definition: 'A six-digit hex value giving the red, green and blue levels of a colour' },
        ],
        mcqs: [
          {
            q: 'What is the denary value of the hexadecimal number A?',
            options: ['10', '11', '15', '16'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'In hexadecimal, A represents 10.',
          },
          {
            q: 'Why is hexadecimal used to display binary?',
            options: ['Each hex digit maps to exactly four bits', 'It is faster for the CPU', 'It uses fewer colours', 'It removes the need for bytes'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Four bits map neatly to one hex digit, so binary becomes much shorter and easier to read.',
          },
        ],
      },
      {
        number: 3,
        title: 'Representing Characters, Images and Sound',
        notes: [
          'Characters are stored as numeric codes using a character set such as ASCII or Unicode.',
          'Images are stored as a grid of pixels, each with a colour value.',
          'Sound is sampled at regular intervals and each sample stored as a number.',
        ],
        facts: [
          { term: 'Character set', definition: 'A defined list of characters and the codes that represent them' },
          { term: 'Pixel', definition: 'A single picture element, the smallest unit of an image' },
          { term: 'Resolution', definition: 'The number of pixels in an image, affecting detail and file size' },
          { term: 'Colour depth', definition: 'The number of bits used to store the colour of each pixel' },
          { term: 'Sample rate', definition: 'The number of samples of sound taken per second' },
          { term: 'Bit depth', definition: 'The number of bits used to store each sound sample' },
          { term: 'Compression', definition: 'Reducing file size by removing or encoding data more efficiently' },
        ],
        mcqs: [
          {
            q: 'Increasing an image\u2019s colour depth will:',
            options: ['Increase the file size and allow more colours', 'Reduce the file size', 'Reduce the resolution', 'Change the sound quality'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'More bits per pixel means more colours available, but each pixel takes more storage.',
          },
          {
            q: 'The sample rate of a sound file is:',
            options: ['How many samples are taken per second', 'How loud the sound is', 'How many bits per sample', 'The length of the file'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Sample rate is the number of measurements of the wave taken each second.',
          },
        ],
      },
    ],
  },
  {
    title: 'Hardware and Networks',
    overview:
      'The processor, memory, storage and the connections between machines. Learn what each component actually does, not just its name.',
    objectives: [
      'Describe the fetch\u2013decode\u2013execute cycle.',
      'Compare RAM, ROM and secondary storage.',
      'Explain how networks and addressing work.',
    ],
    examTip:
      'When asked why a component is needed, state its function in the cycle. "The cache is fast memory close to the CPU that reduces access time" is the shape of a full answer.',
    chapters: [
      {
        number: 4,
        title: 'The CPU',
        notes: [
          'The CPU fetches, decodes and executes instructions in a continuous cycle.',
          'The ALU performs arithmetic and logic; the control unit directs the cycle.',
          'Clock speed, cache size and core count all affect performance.',
        ],
        facts: [
          { term: 'CPU', definition: 'The central processing unit that executes program instructions' },
          { term: 'ALU', definition: 'The arithmetic logic unit that performs calculations and comparisons' },
          { term: 'Control unit', definition: 'The component that directs the fetch\u2013decode\u2013execute cycle' },
          { term: 'Register', definition: 'A very small, very fast storage location inside the CPU' },
          { term: 'Program counter', definition: 'A register holding the address of the next instruction' },
          { term: 'Cache', definition: 'Fast memory close to the CPU that stores frequently used data' },
          { term: 'Clock speed', definition: 'The number of cycles the CPU performs per second, in hertz' },
        ],
        mcqs: [
          {
            q: 'Which component performs arithmetic and logical operations?',
            options: ['The ALU', 'The control unit', 'The cache', 'The program counter'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The arithmetic logic unit carries out calculations and comparisons.',
          },
          {
            q: 'The program counter holds:',
            options: ['The address of the next instruction', 'The result of the last calculation', 'The clock speed', 'The contents of the cache'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'The program counter tracks which instruction to fetch next.',
          },
        ],
      },
      {
        number: 5,
        title: 'Memory and Storage',
        notes: [
          'RAM is volatile working memory holding programs currently in use.',
          'ROM is non-volatile and holds the start-up instructions.',
          'Secondary storage keeps data permanently when the power is off.',
        ],
        facts: [
          { term: 'RAM', definition: 'Volatile working memory holding programs and data currently in use' },
          { term: 'ROM', definition: 'Non-volatile memory holding start-up instructions that cannot normally be changed' },
          { term: 'Volatile', definition: 'Loses its contents when the power is switched off' },
          { term: 'Secondary storage', definition: 'Permanent storage such as a hard disk or SSD' },
          { term: 'Solid state', definition: 'Storage with no moving parts, using flash memory' },
          { term: 'Virtual memory', definition: 'Disk space used as extra RAM when memory runs out' },
          { term: 'Embedded system', definition: 'A computer built into another device to control it, such as a washing machine' },
        ],
        mcqs: [
          {
            q: 'Which type of memory loses its contents when power is lost?',
            options: ['RAM', 'ROM', 'A hard disk', 'An SSD'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'RAM is volatile, so its contents disappear when power is removed.',
          },
          {
            q: 'Virtual memory is used when:',
            options: ['RAM is full, so disk space is used instead', 'The CPU is too fast', 'The monitor is broken', 'The network is disconnected'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'When physical RAM runs out, the system uses disk space as slower extra memory.',
          },
        ],
      },
      {
        number: 6,
        title: 'Networks and Addressing',
        notes: [
          'A LAN covers one site; a WAN spans large distances.',
          'A router forwards data between networks; a switch connects devices within a LAN.',
          'An IP address identifies a device on a network; a MAC address is fixed to the hardware.',
        ],
        facts: [
          { term: 'LAN', definition: 'A local area network covering a single site such as a school' },
          { term: 'WAN', definition: 'A wide area network spanning large geographical areas' },
          { term: 'Router', definition: 'A device that forwards data packets between networks' },
          { term: 'Switch', definition: 'A device that connects devices within a LAN and sends data to the right port' },
          { term: 'IP address', definition: 'A logical address identifying a device on a network' },
          { term: 'Protocol', definition: 'An agreed set of rules for how data is transmitted' },
          { term: 'Bandwidth', definition: 'The amount of data a connection can carry per second' },
        ],
        mcqs: [
          {
            q: 'Which device forwards data between different networks?',
            options: ['Router', 'Switch', 'Monitor', 'Hub only'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'A router directs packets between separate networks.',
          },
          {
            q: 'A protocol is best described as:',
            options: ['A set of rules for transmitting data', 'A type of cable', 'A storage device', 'A programming language'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Protocols are the agreed rules that let devices communicate.',
          },
        ],
      },
    ],
  },
  {
    title: 'Programming and Algorithms',
    overview:
      'Constructs, structures and searching. This unit is where pseudocode answers are marked step by step.',
    objectives: [
      'Write algorithms using sequence, selection and iteration.',
      'Choose an appropriate data structure for a task.',
      'Compare searching and sorting algorithms.',
    ],
    examTip:
      'Pseudocode must be unambiguous. Use indentation for loops and conditions so the examiner can follow the logic.',
    chapters: [
      {
        number: 7,
        title: 'Algorithms and Pseudocode',
        notes: [
          'All programs are built from sequence, selection and iteration.',
          'Pseudocode describes logic without the strict rules of a real language.',
          'Decomposition splits a problem into smaller, manageable parts.',
        ],
        facts: [
          { term: 'Algorithm', definition: 'A sequence of steps that solves a problem' },
          { term: 'Pseudocode', definition: 'A readable, structured description of an algorithm' },
          { term: 'Sequence', definition: 'Instructions carried out one after another in order' },
          { term: 'Selection', definition: 'Choosing a path using a condition, such as IF or CASE' },
          { term: 'Iteration', definition: 'Repeating instructions using a loop' },
          { term: 'Flowchart', definition: 'A diagram using standard symbols to show an algorithm' },
          { term: 'Decomposition', definition: 'Breaking a large problem into smaller sub-problems' },
        ],
        mcqs: [
          {
            q: 'A WHILE loop is an example of:',
            options: ['Iteration', 'Selection', 'Sequence', 'Decomposition'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'A WHILE loop repeats instructions, which is iteration.',
          },
          {
            q: 'Decomposition means:',
            options: ['Breaking a problem into smaller parts', 'Repeating a step', 'Removing all variables', 'Compressing a file'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Decomposition splits a complex problem into manageable sub-problems.',
          },
        ],
      },
      {
        number: 8,
        title: 'Data Structures',
        notes: [
          'An array holds multiple items of the same type under one name.',
          'A stack is Last-In-First-Out; a queue is First-In-First-Out.',
          'A record groups related fields of different types together.',
        ],
        facts: [
          { term: 'Variable', definition: 'A named store whose value can change while a program runs' },
          { term: 'Constant', definition: 'A named value that cannot change while a program runs' },
          { term: 'Array', definition: 'A collection of items of the same type stored under one name' },
          { term: 'Record', definition: 'A structure grouping related fields of different data types' },
          { term: 'Stack', definition: 'A Last-In-First-Out structure where the last item added is removed first' },
          { term: 'Queue', definition: 'A First-In-First-Out structure where the first item added is removed first' },
          { term: 'String', definition: 'A sequence of characters treated as a single value' },
        ],
        mcqs: [
          {
            q: 'A queue removes items in which order?',
            options: ['First in, first out', 'Last in, first out', 'Random order', 'Alphabetical order'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'A queue is FIFO: the first item added is the first removed.',
          },
          {
            q: 'A record is used to:',
            options: ['Group related fields of different data types', 'Store many identical items', 'Repeat instructions', 'Sort a list'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Records group related fields, such as a student’s name, age and grade, as one structure.',
          },
        ],
      },
      {
        number: 9,
        title: 'Searching and Sorting',
        notes: [
          'A linear search checks each item in turn and works on unsorted data.',
          'A binary search repeatedly halves a sorted list, so it is far faster on large data.',
          'Bubble sort repeatedly swaps adjacent items; merge sort divides and then merges.',
        ],
        facts: [
          { term: 'Linear search', definition: 'Checking each item in turn until the target is found' },
          { term: 'Binary search', definition: 'Repeatedly halving a sorted list to find a target quickly' },
          { term: 'Bubble sort', definition: 'Sorting by repeatedly swapping adjacent items that are in the wrong order' },
          { term: 'Merge sort', definition: 'Sorting by dividing the list then merging sorted halves' },
          { term: 'Time complexity', definition: 'How the run time of an algorithm grows with input size' },
          { term: 'Comparison', definition: 'Testing whether two values are equal or one is larger' },
          { term: 'Efficiency', definition: 'Completing a task using as few steps as possible' },
        ],
        mcqs: [
          {
            q: 'A binary search requires the data to be:',
            options: ['Sorted', 'Unsorted', 'Stored as a string', 'Small in size'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Binary search halves the list each step, which only works on sorted data.',
          },
          {
            q: 'On a large sorted list, which search is faster?',
            options: ['Binary search', 'Linear search', 'Both the same', 'Neither can be used'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Binary search halves the remaining data each step, so it is far faster on large lists.',
          },
        ],
      },
    ],
  },
  {
    title: 'Cyber Security and Ethics',
    overview:
      'Threats, defences, encryption and the law. Answers need both the threat and a specific defence.',
    objectives: [
      'Identify common cyber threats and their defences.',
      'Explain symmetric and asymmetric encryption.',
      'Describe legal, ethical and environmental issues.',
    ],
    examTip:
      'Pair each threat with a defence. Naming a firewall without saying what it blocks rarely earns the mark.',
    chapters: [
      {
        number: 10,
        title: 'Threats and Cyber Security',
        notes: [
          'Malware is software written to damage or gain access to a system.',
          'Phishing tricks users into revealing details using fake messages.',
          'A firewall filters incoming and outgoing traffic using rules.',
        ],
        facts: [
          { term: 'Malware', definition: 'Software designed to disrupt a system or gain unauthorised access' },
          { term: 'Phishing', definition: 'Faking a message from a trusted source to steal user details' },
          { term: 'Brute force attack', definition: 'Repeatedly trying combinations until a password is found' },
          { term: 'Denial of service', definition: 'Flooding a server with requests so genuine users cannot connect' },
          { term: 'Firewall', definition: 'A filter that blocks unauthorised network traffic' },
          { term: 'Anti-malware', definition: 'Software that detects and removes malicious programs' },
          { term: 'Social engineering', definition: 'Manipulating people into revealing confidential information' },
        ],
        mcqs: [
          {
            q: 'A message pretending to be from your bank asking you to confirm a password is:',
            options: ['Phishing', 'A firewall', 'Encryption', 'A protocol'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Phishing impersonates a trusted source to steal credentials.',
          },
          {
            q: 'A firewall improves security by:',
            options: ['Filtering network traffic using rules', 'Encrypting all files automatically', 'Increasing bandwidth', 'Backing up data'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'A firewall inspects traffic and blocks anything not permitted by its rules.',
          },
        ],
      },
      {
        number: 11,
        title: 'Encryption and Authentication',
        notes: [
          'Encryption scrambles data so it cannot be read without the key.',
          'Symmetric encryption uses one shared key; asymmetric uses a public and a private key.',
          'Two-factor authentication adds a second check beyond a password.',
        ],
        facts: [
          { term: 'Encryption', definition: 'Converting data into code so it cannot be read without a key' },
          { term: 'Cipher', definition: 'The method used to encrypt and decrypt data' },
          { term: 'Symmetric encryption', definition: 'Encryption using the same single key to encrypt and decrypt' },
          { term: 'Asymmetric encryption', definition: 'Encryption using a public key to encrypt and a private key to decrypt' },
          { term: 'Public key', definition: 'A key shared openly, used to encrypt data sent to its owner' },
          { term: 'Private key', definition: 'A key kept secret, used to decrypt data encrypted with the public key' },
          { term: 'Two-factor authentication', definition: 'Using two independent checks, such as a password and a code, to sign in' },
        ],
        mcqs: [
          {
            q: 'In asymmetric encryption, which key is shared openly?',
            options: ['The public key', 'The private key', 'Both keys', 'Neither key'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The public key is distributed openly; the private key stays secret.',
          },
          {
            q: 'Two-factor authentication improves security because:',
            options: ['A stolen password alone is not enough to sign in', 'It removes the need for a password', 'It encrypts the whole disk', 'It blocks all malware'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'A second independent check means a stolen password alone cannot grant access.',
          },
        ],
      },
      {
        number: 12,
        title: 'Legal, Ethical and Environmental Impacts',
        notes: [
          'Data protection laws control how personal data is stored and used.',
          'Copyright protects creative work; a licence sets allowed use.',
          'E-waste and the energy used by data centres are major environmental issues.',
        ],
        facts: [
          { term: 'Data protection', definition: 'Laws controlling how personal data is collected, stored and used' },
          { term: 'Copyright', definition: 'Legal protection giving the creator control over their work' },
          { term: 'Acceptable use policy', definition: 'Rules stating what employees may and may not do on a network' },
          { term: 'E-waste', definition: 'Discarded electronic equipment, which can release toxic materials' },
          { term: 'Digital divide', definition: 'The gap between those with and without access to digital technology' },
          { term: 'Accessibility', definition: 'Designing technology so people with disabilities can use it' },
          { term: 'Intellectual property', definition: 'Creations of the mind that the law protects, such as software or designs' },
        ],
        mcqs: [
          {
            q: 'An acceptable use policy sets out:',
            options: ['What users may and may not do on a network', 'The price of hardware', 'The speed of the internet', 'The size of a hard disk'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'An AUP lists the permitted and prohibited uses of an organisation’s systems.',
          },
          {
            q: 'The digital divide refers to:',
            options: ['The gap between those with and without access to technology', 'A type of encryption', 'A network protocol', 'A programming error'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'It describes inequality in access to digital devices and connectivity.',
          },
        ],
      },
    ],
  },
];
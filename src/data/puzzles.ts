import { PuzzleLevel, getSolutionValues } from '../types/game';
import { generateProceduralLevel } from './levelGenerator';

export const TOTAL_LEVELS = 200;

/** Signature handcrafted missions with crisp, bite-sized single-fact clues (never dumping everything in one card!) */
const HANDCRAFTED_LEVELS: Record<number, PuzzleLevel> = {
  // =========================================================================
  // LEVEL 1: SPACE ROCKETS — First Launch (Warmup)
  // =========================================================================
  1: {
    id: 1,
    theme: 'rocket',
    themeLabel: 'Space Rockets',
    title: 'First Launch',
    subtitle: 'Space Rockets · 4 Columns · Warmup',
    difficulty: 'Warmup',
    isHardLevel: false,
    columnNames: ['Rocket A', 'Rocket B', 'Rocket C', 'Rocket D'],
    rows: ['color', 'astronaut', 'destination'],
    options: {
      color: ['white', 'red', 'purple', 'blue'],
      astronaut: ['maya', 'sophia', 'zara', 'leo'],
      destination: ['vera', 'rosalia', 'cindral', 'pyros'],
    },
    solution: {
      color: ['white', 'red', 'purple', 'blue'],
      astronaut: ['maya', 'sophia', 'zara', 'leo'],
      destination: ['vera', 'rosalia', 'cindral', 'pyros'],
    },
    initialRevealed: ['color:0', 'destination:1'],
    locks: {
      'destination:3': 3,
    },
    maxHearts: 3,
    rewardCoins: 60,
    clues: [
      {
        id: 'l1-c1',
        tokens: [{ type: 'text', value: 'Every color, astronaut, and planet appears once.' }],
      },
      {
        id: 'l1-c2',
        tokens: [
          { type: 'item', row: 'color', id: 'blue' },
          { type: 'text', value: ' is at one of the ends.' },
        ],
        helpsCells: ['color:3'],
      },
      {
        id: 'l1-c3',
        tokens: [
          { type: 'item', row: 'color', id: 'purple' },
          { type: 'text', value: ' is immediately left of ' },
          { type: 'item', row: 'color', id: 'blue' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['color:2', 'color:3'],
      },
      {
        id: 'l1-c4',
        tokens: [
          { type: 'item', row: 'astronaut', id: 'sophia' },
          { type: 'text', value: ' flies right between ' },
          { type: 'item', row: 'color', id: 'white' },
          { type: 'text', value: ' and ' },
          { type: 'item', row: 'color', id: 'purple' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['astronaut:1', 'color:0', 'color:2'],
      },
      {
        id: 'l1-c5',
        tokens: [
          { type: 'item', row: 'astronaut', id: 'maya' },
          { type: 'text', value: ' is immediately left of ' },
          { type: 'item', row: 'destination', id: 'rosalia' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['astronaut:0', 'destination:1'],
      },
      {
        id: 'l1-c6',
        tokens: [
          { type: 'item', row: 'astronaut', id: 'maya' },
          { type: 'text', value: ' is heading to ' },
          { type: 'item', row: 'destination', id: 'vera' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['astronaut:0', 'destination:0'],
      },
      {
        id: 'l1-c7',
        tokens: [
          { type: 'item', row: 'destination', id: 'vera' },
          { type: 'text', value: ' and ' },
          { type: 'item', row: 'destination', id: 'cindral' },
          { type: 'text', value: ' are 2 columns apart.' },
        ],
        helpsCells: ['destination:0', 'destination:2'],
      },
      {
        id: 'l1-c8',
        tokens: [
          { type: 'item', row: 'astronaut', id: 'zara' },
          { type: 'text', value: ' is heading to ' },
          { type: 'item', row: 'destination', id: 'cindral' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['astronaut:2', 'destination:2'],
      },
    ],
  },

  // =========================================================================
  // LEVEL 2: CITY ARCHITECTS — Skyline Blueprints (Shared Split Square!)
  // =========================================================================
  2: {
    id: 2,
    theme: 'architect',
    themeLabel: 'City Architects',
    title: 'Skyline Blueprints',
    subtitle: 'City Architects · Shared Split Square & Borders',
    difficulty: 'Standard',
    isHardLevel: false,
    columnNames: ['Architect A', 'Architect B', 'Architect C', 'Architect D'],
    rows: ['person', 'experience', 'building', 'problem'],
    options: {
      person: ['haruto', 'elena', 'marco', 'mei'],
      experience: ['intern', 'junior', 'senior', 'master'],
      building: ['school', 'hospital', 'museum'],
      problem: ['approval', 'budget', 'crack', 'weather'],
    },
    solution: {
      person: ['haruto', 'elena', 'marco', 'mei'],
      experience: ['junior', 'intern', 'senior', 'master'],
      building: ['school', 'hospital', 'school', 'museum'],
      problem: ['approval', 'budget', 'crack', ['weather', 'approval']],
    },
    initialRevealed: ['person:0', 'problem:2'],
    locks: {
      'building:2': 4,
      'person:3': 7,
    },
    maxHearts: 3,
    rewardCoins: 80,
    clues: [
      {
        id: 'l2-c1',
        tokens: [
          { type: 'item', row: 'person', id: 'haruto' },
          { type: 'text', value: " is waiting for the city's " },
          { type: 'item', row: 'problem', id: 'approval' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['person:0', 'problem:0'],
      },
      {
        id: 'l2-c2',
        tokens: [
          { type: 'item', row: 'person', id: 'haruto' },
          { type: 'text', value: ' is the ' },
          { type: 'item', row: 'experience', id: 'junior' },
          { type: 'text', value: ' architect.' },
        ],
        helpsCells: ['person:0', 'experience:0'],
      },
      {
        id: 'l2-c3',
        tokens: [
          { type: 'text', value: 'The ' },
          { type: 'item', row: 'experience', id: 'intern' },
          { type: 'text', value: ' stands immediately left of ' },
          { type: 'item', row: 'problem', id: 'crack' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['experience:1', 'problem:2'],
      },
      {
        id: 'l2-c4',
        tokens: [
          { type: 'text', value: 'The ' },
          { type: 'item', row: 'experience', id: 'intern' },
          { type: 'text', value: ' is solving a ' },
          { type: 'item', row: 'problem', id: 'budget' },
          { type: 'text', value: ' issue.' },
        ],
        helpsCells: ['experience:1', 'problem:1'],
      },
      {
        id: 'l2-c5',
        tokens: [
          { type: 'item', row: 'building', id: 'hospital' },
          { type: 'text', value: ' sits right between the two ' },
          { type: 'item', row: 'building', id: 'school' },
          { type: 'text', value: ' sites.' },
        ],
        helpsCells: ['building:0', 'building:1', 'building:2'],
      },
      {
        id: 'l2-c6',
        tokens: [
          { type: 'item', row: 'person', id: 'elena' },
          { type: 'text', value: ' stands right between ' },
          { type: 'item', row: 'person', id: 'haruto' },
          { type: 'text', value: ' and ' },
          { type: 'item', row: 'person', id: 'marco' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['person:0', 'person:1', 'person:2'],
      },
      {
        id: 'l2-c7',
        tokens: [
          { type: 'item', row: 'person', id: 'marco' },
          { type: 'text', value: ' is the ' },
          { type: 'item', row: 'experience', id: 'senior' },
          { type: 'text', value: ' architect.' },
        ],
        helpsCells: ['person:2', 'experience:2'],
      },
      {
        id: 'l2-c8',
        tokens: [
          { type: 'text', value: 'The ' },
          { type: 'item', row: 'experience', id: 'master' },
          { type: 'text', value: ' builds the ' },
          { type: 'item', row: 'building', id: 'museum' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['experience:3', 'building:3'],
      },
      {
        id: 'l2-c9',
        tokens: [
          { type: 'text', value: 'One half of the ' },
          { type: 'item', row: 'building', id: 'museum' },
          { type: 'text', value: "'s split problem is " },
          { type: 'item', row: 'problem', id: 'weather' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['building:3', 'problem:3'],
        helpsItems: [{ key: 'problem:3', value: 'weather' }],
      },
    ],
  },

  // =========================================================================
  // LEVEL 3: COZY CAFE — Morning Rush (Bite-Sized Clues + Matching Borders)
  // =========================================================================
  3: {
    id: 3,
    theme: 'cafe',
    themeLabel: 'Cozy Café',
    title: 'Morning Rush',
    subtitle: 'Cozy Café · 4 Counters · Matching Borders',
    difficulty: 'Standard',
    isHardLevel: false,
    columnNames: ['Counter 1', 'Counter 2', 'Counter 3', 'Counter 4'],
    rows: ['barista', 'apron', 'drink', 'pastry'],
    options: {
      barista: ['hana', 'claire', 'devon', 'mateo'],
      apron: ['green', 'yellow', 'red'],
      drink: ['matcha', 'latte', 'mocha', 'espresso'],
      pastry: ['donut', 'croissant', 'muffin'],
    },
    solution: {
      barista: ['hana', 'claire', 'devon', 'mateo'],
      apron: ['green', 'yellow', 'green', 'red'],
      drink: ['matcha', 'latte', 'mocha', 'espresso'],
      pastry: ['donut', 'croissant', 'muffin', 'croissant'],
    },
    initialRevealed: ['drink:1', 'pastry:0'],
    locks: {
      'apron:2': 4,
      'pastry:3': 7,
    },
    maxHearts: 3,
    rewardCoins: 85,
    clues: [
      {
        id: 'l3-c1',
        tokens: [
          { type: 'item', row: 'barista', id: 'hana' },
          { type: 'text', value: ' works immediately left of ' },
          { type: 'item', row: 'drink', id: 'latte' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['barista:0', 'drink:1'],
      },
      {
        id: 'l3-c2',
        tokens: [
          { type: 'item', row: 'barista', id: 'hana' },
          { type: 'text', value: ' pours iced ' },
          { type: 'item', row: 'drink', id: 'matcha' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['barista:0', 'drink:0'],
      },
      {
        id: 'l3-c3',
        tokens: [
          { type: 'item', row: 'apron', id: 'yellow' },
          { type: 'text', value: ' stands right between the two ' },
          { type: 'item', row: 'apron', id: 'green' },
          { type: 'text', value: ' aprons.' },
        ],
        helpsCells: ['apron:0', 'apron:1', 'apron:2'],
      },
      {
        id: 'l3-c4',
        tokens: [
          { type: 'item', row: 'barista', id: 'claire' },
          { type: 'text', value: ' wears the ' },
          { type: 'item', row: 'apron', id: 'yellow' },
          { type: 'text', value: ' apron.' },
        ],
        helpsCells: ['barista:1', 'apron:1'],
      },
      {
        id: 'l3-c5',
        tokens: [
          { type: 'item', row: 'barista', id: 'mateo' },
          { type: 'text', value: ' wears ' },
          { type: 'item', row: 'apron', id: 'red' },
          { type: 'text', value: ' — not in the left half.' },
        ],
        helpsCells: ['barista:3', 'apron:3'],
      },
      {
        id: 'l3-c6',
        tokens: [
          { type: 'item', row: 'barista', id: 'mateo' },
          { type: 'text', value: ' pulls ' },
          { type: 'item', row: 'drink', id: 'espresso' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['barista:3', 'drink:3'],
      },
      {
        id: 'l3-c7',
        tokens: [
          { type: 'text', value: 'The two matching pastry borders are ' },
          { type: 'item', row: 'pastry', id: 'croissant' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['pastry:1', 'pastry:3'],
      },
      {
        id: 'l3-c8',
        tokens: [
          { type: 'item', row: 'barista', id: 'devon' },
          { type: 'text', value: ' serves blueberry ' },
          { type: 'item', row: 'pastry', id: 'muffin' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['barista:2', 'pastry:2'],
      },
      {
        id: 'l3-c9',
        tokens: [
          { type: 'item', row: 'drink', id: 'mocha' },
          { type: 'text', value: ' is immediately left of ' },
          { type: 'item', row: 'drink', id: 'espresso' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['drink:2', 'drink:3'],
      },
    ],
  },

  // =========================================================================
  // LEVEL 4: POTION SHOP — Moonlit Apothecary (Shared Split Ingredient!)
  // =========================================================================
  4: {
    id: 4,
    theme: 'potion',
    themeLabel: 'Potion Shop',
    title: 'Moonlit Apothecary',
    subtitle: 'Potion Shop · 5 Shelves · Shared Split Brew',
    difficulty: 'Tricky',
    isHardLevel: false,
    columnNames: ['Shelf A', 'Shelf B', 'Shelf C', 'Shelf D', 'Shelf E'],
    rows: ['alchemist', 'flask', 'ingredient', 'effect'],
    options: {
      alchemist: ['rowan', 'lyra', 'orion', 'ivy', 'bram'],
      flask: ['purple', 'blue', 'red', 'green'],
      ingredient: ['starlight', 'feather', 'mushroom', 'crystal', 'herb'],
      effect: ['invis', 'flight', 'glow', 'luck', 'heal'],
    },
    solution: {
      alchemist: ['rowan', 'lyra', 'orion', 'ivy', 'bram'],
      flask: ['purple', 'blue', 'red', 'purple', 'green'],
      ingredient: ['starlight', 'feather', ['mushroom', 'herb'], 'crystal', 'herb'],
      effect: ['invis', 'flight', 'glow', 'luck', 'heal'],
    },
    initialRevealed: ['flask:2', 'ingredient:1', 'effect:4'],
    locks: {
      'flask:3': 4,
      'effect:2': 8,
    },
    maxHearts: 3,
    rewardCoins: 95,
    clues: [
      {
        id: 'l4-c1',
        tokens: [
          { type: 'item', row: 'alchemist', id: 'lyra' },
          { type: 'text', value: ' uses ' },
          { type: 'item', row: 'ingredient', id: 'feather' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['alchemist:1', 'ingredient:1'],
      },
      {
        id: 'l4-c2',
        tokens: [
          { type: 'item', row: 'ingredient', id: 'feather' },
          { type: 'text', value: ' grants ' },
          { type: 'item', row: 'effect', id: 'flight' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['ingredient:1', 'effect:1'],
      },
      {
        id: 'l4-c3',
        tokens: [
          { type: 'item', row: 'alchemist', id: 'rowan' },
          { type: 'text', value: ' stands immediately left of ' },
          { type: 'item', row: 'flask', id: 'blue' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['alchemist:0', 'flask:1'],
      },
      {
        id: 'l4-c4',
        tokens: [
          { type: 'item', row: 'alchemist', id: 'rowan' },
          { type: 'text', value: ' steeps ' },
          { type: 'item', row: 'ingredient', id: 'starlight' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['alchemist:0', 'ingredient:0'],
      },
      {
        id: 'l4-c5',
        tokens: [
          { type: 'item', row: 'ingredient', id: 'starlight' },
          { type: 'text', value: ' grants ' },
          { type: 'item', row: 'effect', id: 'invis' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['ingredient:0', 'effect:0'],
      },
      {
        id: 'l4-c6',
        tokens: [
          { type: 'text', value: 'The two matching flask borders are ' },
          { type: 'item', row: 'flask', id: 'purple' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['flask:0', 'flask:3'],
      },
      {
        id: 'l4-c7',
        tokens: [
          { type: 'item', row: 'alchemist', id: 'bram' },
          { type: 'text', value: ' brews ' },
          { type: 'item', row: 'effect', id: 'heal' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['alchemist:4', 'effect:4'],
      },
      {
        id: 'l4-c8',
        tokens: [
          { type: 'item', row: 'alchemist', id: 'bram' },
          { type: 'text', value: ' uses ' },
          { type: 'item', row: 'ingredient', id: 'herb' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['alchemist:4', 'ingredient:4'],
      },
      {
        id: 'l4-c9',
        tokens: [
          { type: 'item', row: 'alchemist', id: 'orion' },
          { type: 'text', value: ' sits right between ' },
          { type: 'item', row: 'alchemist', id: 'lyra' },
          { type: 'text', value: ' and ' },
          { type: 'item', row: 'alchemist', id: 'ivy' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['alchemist:1', 'alchemist:2', 'alchemist:3'],
      },
      {
        id: 'l4-c10',
        tokens: [
          { type: 'text', value: 'One half of ' },
          { type: 'item', row: 'alchemist', id: 'orion' },
          { type: 'text', value: "'s split brew is " },
          { type: 'item', row: 'ingredient', id: 'mushroom' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['alchemist:2', 'ingredient:2'],
        helpsItems: [{ key: 'ingredient:2', value: 'mushroom' }],
      },
      {
        id: 'l4-c11',
        tokens: [
          { type: 'item', row: 'alchemist', id: 'orion' },
          { type: 'text', value: ' grants ' },
          { type: 'item', row: 'effect', id: 'glow' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['alchemist:2', 'effect:2'],
      },
      {
        id: 'l4-c12',
        tokens: [
          { type: 'item', row: 'alchemist', id: 'ivy' },
          { type: 'text', value: ' uses ' },
          { type: 'item', row: 'ingredient', id: 'crystal' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['alchemist:3', 'ingredient:3'],
      },
    ],
  },

  // =========================================================================
  // LEVEL 5 (HARD!): SPACE ROCKETS — Iron Oxide Run (Bite-Sized Hard Clues!)
  // =========================================================================
  5: {
    id: 5,
    theme: 'rocket',
    themeLabel: 'Space Rockets',
    title: 'Iron Oxide Run',
    subtitle: 'Space Rockets · Blonde Duo Split Cabin · Hard',
    difficulty: 'Hard',
    isHardLevel: true,
    columnNames: ['Rocket A', 'Rocket B', 'Rocket C', 'Rocket D', 'Rocket E'],
    rows: ['color', 'astronaut', 'destination', 'duration'],
    options: {
      color: ['white', 'red', 'blue', 'purple'],
      astronaut: ['maya', 'sophia', 'chloe', 'emma', 'leo', 'zara'],
      destination: ['vera', 'rosalia', 'pyros', 'cindral', 'solis'],
      duration: ['2d', '3d', '4d', '5d', '9d'],
    },
    solution: {
      color: ['white', 'red', 'blue', 'purple', 'red'],
      astronaut: ['maya', 'sophia', ['chloe', 'emma'], 'leo', 'zara'],
      destination: ['vera', 'rosalia', 'pyros', 'cindral', 'solis'],
      duration: ['5d', '4d', '3d', '2d', '9d'],
    },
    initialRevealed: ['color:0', 'color:3', 'destination:1'],
    locks: {
      'destination:0': 5,
      'color:2': 8,
    },
    maxHearts: 2,
    rewardCoins: 140,
    clues: [
      {
        id: 'l5-c1',
        tokens: [
          { type: 'column', colIndex: 2, label: "Rocket C's" },
          { type: 'text', value: ' trip is a third of ' },
          { type: 'column', colIndex: 4, label: "Rocket E's" },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['duration:2', 'duration:4'],
      },
      {
        id: 'l5-c2',
        tokens: [
          { type: 'text', value: 'The two matching ' },
          { type: 'item', row: 'color', id: 'red' },
          { type: 'text', value: ' rockets are 3 columns apart.' },
        ],
        helpsCells: ['color:1', 'color:4'],
      },
      {
        id: 'l5-c3',
        tokens: [
          { type: 'item', row: 'astronaut', id: 'sophia' },
          { type: 'text', value: ' sits right between ' },
          { type: 'item', row: 'color', id: 'white' },
          { type: 'text', value: ' and ' },
          { type: 'item', row: 'color', id: 'blue' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['astronaut:1', 'color:0', 'color:2'],
      },
      {
        id: 'l5-c4',
        tokens: [
          { type: 'text', value: 'Only ' },
          { type: 'item', row: 'color', id: 'blue' },
          { type: 'text', value: ' and ' },
          { type: 'item', row: 'color', id: 'purple' },
          { type: 'text', value: ' fly under 4 days.' },
        ],
        helpsCells: ['color:2', 'color:3', 'duration:2', 'duration:3'],
      },
      {
        id: 'l5-c5',
        tokens: [
          { type: 'item', row: 'astronaut', id: 'chloe' },
          { type: 'text', value: ' is in the split cabin immediately right of ' },
          { type: 'item', row: 'destination', id: 'rosalia' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['astronaut:2', 'destination:1'],
        helpsItems: [{ key: 'astronaut:2', value: 'chloe' }],
      },
      {
        id: 'l5-c6',
        tokens: [
          { type: 'item', row: 'astronaut', id: 'emma' },
          { type: 'text', value: ' shares the split cabin heading to ' },
          { type: 'item', row: 'destination', id: 'pyros' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['astronaut:2', 'destination:2'],
        helpsItems: [
          { key: 'astronaut:2', value: 'emma' },
          { key: 'destination:2', value: 'pyros' },
        ],
      },
      {
        id: 'l5-c7',
        tokens: [
          { type: 'item', row: 'astronaut', id: 'leo' },
          { type: 'text', value: ' flies the shortest trip (' },
          { type: 'item', row: 'duration', id: '2d' },
          { type: 'text', value: ').' },
        ],
        helpsCells: ['astronaut:3', 'duration:3'],
      },
      {
        id: 'l5-c8',
        tokens: [
          { type: 'item', row: 'astronaut', id: 'leo' },
          { type: 'text', value: ' is heading to ' },
          { type: 'item', row: 'destination', id: 'cindral' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['astronaut:3', 'destination:3'],
      },
      {
        id: 'l5-c9',
        tokens: [
          { type: 'item', row: 'destination', id: 'vera' },
          { type: 'text', value: ' and ' },
          { type: 'item', row: 'destination', id: 'cindral' },
          { type: 'text', value: ' are 3 columns apart.' },
        ],
        helpsCells: ['destination:0', 'destination:3'],
      },
      {
        id: 'l5-c10',
        tokens: [
          { type: 'item', row: 'astronaut', id: 'maya' },
          { type: 'text', value: ' flies longer than ' },
          { type: 'item', row: 'astronaut', id: 'sophia' },
          { type: 'text', value: ' at one of the ends.' },
        ],
        helpsCells: ['astronaut:0', 'duration:0', 'duration:1'],
      },
      {
        id: 'l5-c11',
        tokens: [
          { type: 'item', row: 'astronaut', id: 'zara' },
          { type: 'text', value: ' is immediately right of ' },
          { type: 'item', row: 'color', id: 'purple' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['astronaut:4', 'color:3'],
      },
      {
        id: 'l5-c12',
        tokens: [
          { type: 'item', row: 'astronaut', id: 'zara' },
          { type: 'text', value: ' heads to ' },
          { type: 'item', row: 'destination', id: 'solis' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['astronaut:4', 'destination:4'],
      },
    ],
  },

  // =========================================================================
  // LEVEL 10 (HARD!): CITY ARCHITECTS — Grand Civic Plaza (Screenshot-Style Crisp Clues!)
  // =========================================================================
  10: {
    id: 10,
    theme: 'architect',
    themeLabel: 'City Architects',
    title: 'Grand Civic Plaza',
    subtitle: 'City Architects · Student Duo & Shared Split Problems · Hard',
    difficulty: 'Hard',
    isHardLevel: true,
    columnNames: ['Architect A', 'Architect B', 'Architect C', 'Architect D', 'Architect E'],
    rows: ['person', 'expression', 'experience', 'building', 'problem'],
    options: {
      person: ['haruto', 'mei', 'kai', 'elena', 'owen', 'marco'],
      expression: ['happy', 'focused', 'bored', 'confused'],
      experience: ['intern', 'junior', 'mid', 'senior', 'master'],
      building: ['hospital', 'library', 'school', 'tower'],
      problem: ['approval', 'budget', 'weather', 'crack'],
    },
    solution: {
      person: ['haruto', ['mei', 'kai'], 'elena', 'owen', 'marco'],
      expression: ['happy', 'focused', 'bored', 'happy', 'confused'],
      experience: ['mid', 'intern', 'junior', 'master', 'senior'],
      building: ['hospital', 'library', 'school', 'tower', 'school'],
      problem: ['approval', 'budget', 'weather', ['weather', 'approval'], 'crack'],
    },
    initialRevealed: ['person:0', 'experience:2', 'problem:4'],
    locks: {
      'building:2': 5,
      'experience:3': 9,
      'person:4': 13,
    },
    maxHearts: 2,
    rewardCoins: 160,
    clues: [
      {
        id: 'l10-c1',
        tokens: [
          { type: 'item', row: 'person', id: 'marco' },
          { type: 'text', value: ' the ' },
          { type: 'item', row: 'experience', id: 'senior' },
          { type: 'text', value: ' architect builds a ' },
          { type: 'item', row: 'building', id: 'school' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['person:4', 'experience:4', 'building:4'],
      },
      {
        id: 'l10-c2',
        tokens: [
          { type: 'item', row: 'person', id: 'marco' },
          { type: 'text', value: ' has a ' },
          { type: 'item', row: 'problem', id: 'crack' },
          { type: 'text', value: ' problem.' },
        ],
        helpsCells: ['person:4', 'problem:4'],
      },
      {
        id: 'l10-c3',
        tokens: [
          { type: 'item', row: 'person', id: 'haruto' },
          { type: 'text', value: " is waiting for the city's " },
          { type: 'item', row: 'problem', id: 'approval' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['person:0', 'problem:0'],
      },
      {
        id: 'l10-c4',
        tokens: [
          { type: 'item', row: 'person', id: 'haruto' },
          { type: 'text', value: ' is the ' },
          { type: 'item', row: 'experience', id: 'mid' },
          { type: 'text', value: ' architect.' },
        ],
        helpsCells: ['person:0', 'experience:0'],
      },
      {
        id: 'l10-c5',
        tokens: [
          { type: 'item', row: 'person', id: 'haruto' },
          { type: 'text', value: ' designs the ' },
          { type: 'item', row: 'building', id: 'hospital' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['person:0', 'building:0'],
      },
      {
        id: 'l10-c6',
        tokens: [
          { type: 'text', value: 'The ' },
          { type: 'item', row: 'experience', id: 'intern' },
          { type: 'text', value: ' duo sits right between ' },
          { type: 'item', row: 'person', id: 'haruto' },
          { type: 'text', value: ' and ' },
          { type: 'item', row: 'experience', id: 'junior' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['person:0', 'experience:1', 'experience:2'],
      },
      {
        id: 'l10-c7',
        tokens: [
          { type: 'item', row: 'person', id: 'mei' },
          { type: 'text', value: ' is one of the student ' },
          { type: 'item', row: 'experience', id: 'intern' },
          { type: 'text', value: 's.' },
        ],
        helpsCells: ['person:1', 'experience:1'],
        helpsItems: [{ key: 'person:1', value: 'mei' }],
      },
      {
        id: 'l10-c8',
        tokens: [
          { type: 'item', row: 'person', id: 'kai' },
          { type: 'text', value: ' is working on the ' },
          { type: 'item', row: 'building', id: 'library' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['person:1', 'building:1'],
        helpsItems: [
          { key: 'person:1', value: 'kai' },
          { key: 'building:1', value: 'library' },
        ],
      },
      {
        id: 'l10-c9',
        tokens: [
          { type: 'text', value: 'The student ' },
          { type: 'item', row: 'experience', id: 'intern' },
          { type: 'text', value: 's are solving a ' },
          { type: 'item', row: 'problem', id: 'budget' },
          { type: 'text', value: ' issue.' },
        ],
        helpsCells: ['experience:1', 'problem:1'],
      },
      {
        id: 'l10-c10',
        tokens: [
          { type: 'item', row: 'person', id: 'elena' },
          { type: 'text', value: ' is the ' },
          { type: 'item', row: 'experience', id: 'junior' },
          { type: 'text', value: ' architect.' },
        ],
        helpsCells: ['person:2', 'experience:2'],
      },
      {
        id: 'l10-c11',
        tokens: [
          { type: 'item', row: 'person', id: 'elena' },
          { type: 'text', value: ' faces ' },
          { type: 'item', row: 'problem', id: 'weather' },
          { type: 'text', value: ' delays.' },
        ],
        helpsCells: ['person:2', 'problem:2'],
      },
      {
        id: 'l10-c12',
        tokens: [
          { type: 'text', value: 'The ' },
          { type: 'item', row: 'expression', id: 'confused' },
          { type: 'text', value: ' and ' },
          { type: 'item', row: 'expression', id: 'bored' },
          { type: 'text', value: ' architects are not in the left half.' },
        ],
        helpsCells: ['expression:2', 'expression:4'],
      },
      {
        id: 'l10-c13',
        tokens: [
          { type: 'item', row: 'person', id: 'marco' },
          { type: 'text', value: ' is ' },
          { type: 'item', row: 'expression', id: 'confused' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['person:4', 'expression:4'],
      },
      {
        id: 'l10-c14',
        tokens: [
          { type: 'text', value: 'Both matching expression borders feel ' },
          { type: 'item', row: 'expression', id: 'happy' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['expression:0', 'expression:3'],
      },
      {
        id: 'l10-c15',
        tokens: [
          { type: 'item', row: 'person', id: 'owen' },
          { type: 'text', value: ' designs the ' },
          { type: 'item', row: 'building', id: 'tower' },
          { type: 'text', value: '.' },
        ],
        helpsCells: ['person:3', 'building:3'],
      },
    ],
  },
};

/** Seeded shuffle that guarantees picker option order never matches the left-to-right solution order */
function scrambleLevelOptions(level: PuzzleLevel): PuzzleLevel {
  let seed = (level.id * 1103515245 + 12345) >>> 0;
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const randomizedOptions: PuzzleLevel['options'] = {};

  for (const row of level.rows) {
    const opts = [...(level.options[row] ?? [])];
    const orderedUnique: string[] = [];
    for (const s of level.solution[row] ?? []) {
      for (const v of getSolutionValues(s)) {
        if (!orderedUnique.includes(v)) orderedUnique.push(v);
      }
    }

    if (opts.length > 1) {
      for (let attempt = 0; attempt < 10; attempt++) {
        for (let i = opts.length - 1; i > 0; i--) {
          const j = Math.floor(nextRand() * (i + 1));
          [opts[i], opts[j]] = [opts[j], opts[i]];
        }
        const matchesSameIndex = opts.filter((v, idx) => orderedUnique[idx] === v).length;
        if (matchesSameIndex <= 1) break;
      }
      if (opts.every((v, idx) => orderedUnique[idx] === v)) {
        const first = opts.shift()!;
        opts.push(first);
      }
    }

    randomizedOptions[row] = opts;
  }

  return {
    ...level,
    options: randomizedOptions,
  };
}

/** Full 200-level campaign (every 5th level is a Hard milestone!) */
export const PUZZLE_LEVELS: PuzzleLevel[] = Array.from({ length: TOTAL_LEVELS }, (_, idx) => {
  const id = idx + 1;
  const raw = HANDCRAFTED_LEVELS[id] ?? generateProceduralLevel(id);
  return scrambleLevelOptions(raw);
});

export function getLevelById(id: number): PuzzleLevel {
  const clamped = Math.max(1, Math.min(TOTAL_LEVELS, id));
  return PUZZLE_LEVELS[clamped - 1];
}

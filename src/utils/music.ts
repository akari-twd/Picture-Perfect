// Polyphonic Web Audio API Background Music Engine
// 16 distinct scenario soundtracks (+ Title Menu theme) with warm filtered synthesis
// and subtle per-level harmonic variation — zero external audio files required.

import { ScenarioTheme } from '../types/game';

export type MusicTrackId = ScenarioTheme | 'menu';

type PercHit = 'soft' | 'wood' | 'shaker' | null;

export interface MusicTrackMeta {
  id: MusicTrackId;
  title: string;
  mood: string;
  bpm: number;
}

interface TrackComposition extends MusicTrackMeta {
  melodyWave: OscillatorType;
  harmonyWave: OscillatorType;
  bassWave: OscillatorType;
  filterCutoff: number;
  melodyVol: number;
  harmonyVol: number;
  bassVol: number;
  swing: number; // 0 to 0.25
  noteDecay: number; // seconds
  /** 32 eighth-note steps (4 bars of 4/4, or 24 steps for 3/4 waltz) */
  melody: Array<number | null>;
  /** Bassline aligned to steps */
  bass: Array<number | null>;
  /** Chord voicings triggered on phrase beats (array of MIDI notes or null) */
  chords: Array<number[] | null>;
  /** Gentle rhythmic pulse */
  perc?: Array<PercHit>;
}

// MIDI note helper: 60 = C4, 69 = A4 (440 Hz)
function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

const TRACKS: Record<MusicTrackId, TrackComposition> = {
  // 0. Title Menu — Warm, welcoming music-box prelude in C major
  menu: {
    id: 'menu',
    title: 'Picture Perfect Prelude',
    mood: 'Cozy Celesta',
    bpm: 92,
    melodyWave: 'sine',
    harmonyWave: 'triangle',
    bassWave: 'sine',
    filterCutoff: 2200,
    melodyVol: 0.14,
    harmonyVol: 0.06,
    bassVol: 0.1,
    swing: 0,
    noteDecay: 0.55,
    melody: [
      72, null, 76, null, 79, null, 76, null,
      74, null, 79, null, 81, null, 79, null,
      76, null, 79, null, 84, null, 83, null,
      79, null, 76, null, 74, null, null, null,
    ],
    bass: [
      48, null, null, null, 55, null, null, null,
      50, null, null, null, 55, null, null, null,
      57, null, null, null, 53, null, null, null,
      55, null, null, null, 48, null, null, null,
    ],
    chords: [
      [60, 64, 67], null, null, null, null, null, null, null,
      [62, 65, 69], null, null, null, null, null, null, null,
      [60, 64, 69], null, null, null, [60, 65, 69], null, null, null,
      [59, 62, 67], null, null, null, null, null, null, null,
    ],
  },

  // 1. Space Rockets — Dreamy Lydian Cosmic Arpeggio
  rocket: {
    id: 'rocket',
    title: 'Starlight Orbit',
    mood: 'Cosmic Synth · C Lydian',
    bpm: 96,
    melodyWave: 'sine',
    harmonyWave: 'triangle',
    bassWave: 'sine',
    filterCutoff: 2400,
    melodyVol: 0.14,
    harmonyVol: 0.065,
    bassVol: 0.11,
    swing: 0,
    noteDecay: 0.65,
    melody: [
      72, 76, 79, 83, 84, null, 78, null,
      79, null, 76, null, 74, 76, 79, null,
      78, 79, 83, 86, 84, null, 79, null,
      76, null, 78, null, 79, null, null, null,
    ],
    bass: [
      48, null, null, null, 48, null, 55, null,
      50, null, null, null, 50, null, 54, null,
      57, null, null, null, 55, null, null, null,
      54, null, null, null, 55, null, null, null,
    ],
    chords: [
      [60, 64, 67, 71], null, null, null, null, null, null, null,
      [62, 66, 69], null, null, null, null, null, null, null,
      [57, 60, 64, 67], null, null, null, null, null, null, null,
      [59, 62, 66, 67], null, null, null, null, null, null, null,
    ],
    perc: [
      'soft', null, null, 'shaker', null, null, 'shaker', null,
      'soft', null, null, 'shaker', null, null, 'shaker', null,
      'soft', null, null, 'shaker', null, null, 'shaker', null,
      'soft', null, null, 'shaker', null, null, 'shaker', null,
    ],
  },

  // 2. Architects — Crisp 3/4 Blueprint Waltz (24 steps = 4 bars of 3/4)
  architect: {
    id: 'architect',
    title: 'Blueprint Waltz',
    mood: 'Marimba Waltz · D Major',
    bpm: 108,
    melodyWave: 'triangle',
    harmonyWave: 'sine',
    bassWave: 'triangle',
    filterCutoff: 1950,
    melodyVol: 0.14,
    harmonyVol: 0.06,
    bassVol: 0.1,
    swing: 0,
    noteDecay: 0.36,
    melody: [
      74, null, 78, 81, null, 78,
      79, null, 76, 74, null, null,
      76, null, 79, 83, null, 81,
      78, null, 76, 74, null, null,
    ],
    bass: [
      50, null, 57, null, 57, null,
      55, null, 62, null, 62, null,
      57, null, 61, null, 61, null,
      50, null, 57, null, 50, null,
    ],
    chords: [
      null, null, [62, 66, 69], null, [62, 66, 69], null,
      null, null, [62, 67, 71], null, [62, 67, 71], null,
      null, null, [61, 64, 69], null, [61, 64, 69], null,
      null, null, [62, 66, 69], null, null, null,
    ],
    perc: [
      'wood', null, 'shaker', null, 'shaker', null,
      'wood', null, 'shaker', null, 'shaker', null,
      'wood', null, 'shaker', null, 'shaker', null,
      'wood', null, 'shaker', null, 'shaker', null,
    ],
  },

  // 3. Cafe — Warm Bossa Nova Rhodes Lounge
  cafe: {
    id: 'cafe',
    title: 'Bossa Espresso',
    mood: 'Café Lounge · F Maj7',
    bpm: 94,
    melodyWave: 'sine',
    harmonyWave: 'sine',
    bassWave: 'triangle',
    filterCutoff: 1600,
    melodyVol: 0.15,
    harmonyVol: 0.075,
    bassVol: 0.12,
    swing: 0.14,
    noteDecay: 0.5,
    melody: [
      76, null, 72, 74, null, 76, null, 77,
      null, 76, 74, null, 72, null, 69, null,
      74, null, 70, 72, null, 74, null, 76,
      null, 74, 72, null, 69, null, null, null,
    ],
    bass: [
      53, null, null, 53, null, null, 60, null,
      50, null, null, 50, null, null, 57, null,
      55, null, null, 55, null, null, 62, null,
      48, null, null, 48, null, null, 55, null,
    ],
    chords: [
      [60, 64, 65, 69], null, null, [60, 64, 65, 69], null, null, null, null,
      [57, 60, 62, 65], null, null, [57, 60, 62, 65], null, null, null, null,
      [58, 62, 65, 67], null, null, [58, 62, 65, 67], null, null, null, null,
      [58, 60, 64, 67], null, null, [58, 60, 64, 67], null, null, null, null,
    ],
    perc: [
      'soft', null, 'shaker', 'wood', null, 'shaker', 'wood', null,
      'soft', null, 'shaker', 'wood', null, 'shaker', null, 'wood',
      'soft', null, 'shaker', 'wood', null, 'shaker', 'wood', null,
      'soft', null, 'shaker', 'wood', null, 'shaker', null, 'wood',
    ],
  },

  // 4. Potion Lab — Whimsical Mysterious Alchemist Music Box
  potion: {
    id: 'potion',
    title: "Alchemist's Celesta",
    mood: 'Mystic Chimes · D Dorian',
    bpm: 102,
    melodyWave: 'triangle',
    harmonyWave: 'sine',
    bassWave: 'sine',
    filterCutoff: 2500,
    melodyVol: 0.13,
    harmonyVol: 0.06,
    bassVol: 0.1,
    swing: 0.06,
    noteDecay: 0.45,
    melody: [
      74, 77, 81, null, 79, 77, 76, null,
      74, 72, 74, 77, 83, null, 81, null,
      86, 84, 81, null, 79, 77, 74, null,
      76, 79, 77, 74, 72, null, 74, null,
    ],
    bass: [
      50, null, null, null, 57, null, null, null,
      48, null, null, null, 55, null, null, null,
      46, null, null, null, 53, null, null, null,
      57, null, null, null, 50, null, null, null,
    ],
    chords: [
      [62, 65, 69], null, null, null, null, null, null, null,
      [60, 64, 67], null, null, null, null, null, null, null,
      [58, 62, 65], null, null, null, null, null, null, null,
      [61, 64, 69], null, null, null, [62, 65, 69], null, null, null,
    ],
    perc: [
      null, null, 'wood', null, null, null, 'shaker', null,
      null, null, 'wood', null, null, null, 'shaker', null,
      null, null, 'wood', null, null, null, 'shaker', null,
      null, null, 'wood', null, 'shaker', null, null, null,
    ],
  },

  // 5. World Places — Breezy Travel Acoustic Groove in G Major
  places: {
    id: 'places',
    title: 'Horizon Breeze',
    mood: 'Travel Folk · G Major',
    bpm: 100,
    melodyWave: 'triangle',
    harmonyWave: 'sine',
    bassWave: 'triangle',
    filterCutoff: 2100,
    melodyVol: 0.14,
    harmonyVol: 0.065,
    bassVol: 0.1,
    swing: 0.08,
    noteDecay: 0.42,
    melody: [
      79, null, 81, 83, null, 79, 76, null,
      74, null, 76, 79, null, 81, null, null,
      83, null, 86, 83, null, 81, 79, null,
      76, 74, 76, 79, null, null, null, null,
    ],
    bass: [
      55, null, null, 59, null, null, 62, null,
      48, null, null, 52, null, null, 55, null,
      52, null, null, 55, null, null, 59, null,
      50, null, null, 54, null, null, 55, null,
    ],
    chords: [
      [59, 62, 67], null, null, null, [59, 62, 67], null, null, null,
      [60, 64, 67], null, null, null, [60, 64, 67], null, null, null,
      [59, 64, 67], null, null, null, [59, 64, 67], null, null, null,
      [57, 62, 66], null, null, null, [59, 62, 67], null, null, null,
    ],
    perc: [
      'soft', null, 'shaker', null, 'wood', null, 'shaker', null,
      'soft', null, 'shaker', null, 'wood', null, 'shaker', null,
      'soft', null, 'shaker', null, 'wood', null, 'shaker', null,
      'soft', null, 'shaker', null, 'wood', null, 'shaker', null,
    ],
  },

  // 6. Desk & Drawers — Cozy Lo-Fi Study Beat in Eb Major7
  drawer: {
    id: 'drawer',
    title: 'Cozy Study Lo-Fi',
    mood: 'Warm Lo-Fi · Eb Maj7',
    bpm: 84,
    melodyWave: 'sine',
    harmonyWave: 'sine',
    bassWave: 'sine',
    filterCutoff: 1350,
    melodyVol: 0.14,
    harmonyVol: 0.08,
    bassVol: 0.12,
    swing: 0.16,
    noteDecay: 0.6,
    melody: [
      74, null, 75, null, 79, null, 77, 75,
      74, null, 70, null, 72, null, null, null,
      75, null, 77, null, 82, null, 79, 77,
      75, null, 74, null, 70, null, null, null,
    ],
    bass: [
      51, null, null, null, null, null, 58, null,
      48, null, null, null, null, null, 55, null,
      53, null, null, null, null, null, 60, null,
      46, null, null, null, null, null, 53, null,
    ],
    chords: [
      [58, 62, 63, 67], null, null, null, null, null, null, null,
      [58, 60, 63, 67], null, null, null, null, null, null, null,
      [60, 63, 65, 68], null, null, null, null, null, null, null,
      [58, 60, 62, 65], null, null, null, null, null, null, null,
    ],
    perc: [
      'soft', null, 'shaker', null, 'wood', null, 'shaker', 'soft',
      null, null, 'shaker', null, 'wood', null, 'shaker', null,
      'soft', null, 'shaker', null, 'wood', null, 'shaker', 'soft',
      null, null, 'shaker', null, 'wood', null, 'shaker', null,
    ],
  },

  // 7. Pet Costumes — Bouncy Playful Pizzicato & Xylophone
  pet: {
    id: 'pet',
    title: 'Playful Paws',
    mood: 'Bouncy Xylophone · C Major',
    bpm: 120,
    melodyWave: 'triangle',
    harmonyWave: 'sine',
    bassWave: 'triangle',
    filterCutoff: 2500,
    melodyVol: 0.13,
    harmonyVol: 0.055,
    bassVol: 0.1,
    swing: 0.1,
    noteDecay: 0.28,
    melody: [
      72, 76, 79, null, 81, 79, 76, null,
      74, 77, 81, null, 79, null, 76, null,
      84, 83, 81, 79, 76, 79, 81, null,
      79, 74, 76, 72, null, null, null, null,
    ],
    bass: [
      48, null, 55, null, 48, null, 55, null,
      50, null, 57, null, 55, null, 59, null,
      53, null, 60, null, 52, null, 59, null,
      55, null, 59, null, 48, null, null, null,
    ],
    chords: [
      null, [64, 67], null, null, null, [64, 67], null, null,
      null, [65, 69], null, null, null, [62, 67], null, null,
      null, [65, 69], null, null, null, [64, 67], null, null,
      null, [62, 67], null, null, [60, 64, 67], null, null, null,
    ],
    perc: [
      'soft', null, 'wood', null, 'soft', null, 'wood', 'shaker',
      'soft', null, 'wood', null, 'soft', null, 'wood', null,
      'soft', null, 'wood', null, 'soft', null, 'wood', 'shaker',
      'soft', null, 'wood', null, 'soft', null, null, null,
    ],
  },

  // 8. Magic Portals — Shimmering Ethereal A Dorian Soundscape
  portal: {
    id: 'portal',
    title: 'Astral Gateways',
    mood: 'Ethereal Pad · A Dorian',
    bpm: 88,
    melodyWave: 'sine',
    harmonyWave: 'sine',
    bassWave: 'sine',
    filterCutoff: 2100,
    melodyVol: 0.14,
    harmonyVol: 0.08,
    bassVol: 0.11,
    swing: 0,
    noteDecay: 0.85,
    melody: [
      81, null, 79, null, 76, null, 79, null,
      81, null, 84, null, 83, null, 79, null,
      78, null, 79, null, 81, null, 86, null,
      84, null, 81, null, 79, null, null, null,
    ],
    bass: [
      45, null, null, null, 52, null, null, null,
      48, null, null, null, 55, null, null, null,
      50, null, null, null, 57, null, null, null,
      43, null, null, null, 45, null, null, null,
    ],
    chords: [
      [57, 60, 64, 67], null, null, null, null, null, null, null,
      [60, 64, 67, 71], null, null, null, null, null, null, null,
      [57, 62, 66, 69], null, null, null, null, null, null, null,
      [55, 59, 62, 67], null, null, null, null, null, null, null,
    ],
  },

  // 9. Life Profiles — Upbeat Morning Piano Groove
  profile: {
    id: 'profile',
    title: 'Morning Routine',
    mood: 'Bright Piano · F Major',
    bpm: 104,
    melodyWave: 'triangle',
    harmonyWave: 'sine',
    bassWave: 'sine',
    filterCutoff: 2000,
    melodyVol: 0.135,
    harmonyVol: 0.065,
    bassVol: 0.1,
    swing: 0.05,
    noteDecay: 0.42,
    melody: [
      77, null, 81, null, 84, 81, 79, null,
      77, 79, 81, null, 76, null, null, null,
      74, null, 77, null, 81, 79, 77, null,
      79, 81, 79, 76, 77, null, null, null,
    ],
    bass: [
      53, null, null, 53, 60, null, null, null,
      50, null, null, 50, 57, null, null, null,
      46, null, null, 46, 53, null, null, null,
      48, null, null, 55, 53, null, null, null,
    ],
    chords: [
      [60, 65, 69], null, null, null, [60, 65, 69], null, null, null,
      [57, 62, 65], null, null, null, [57, 62, 65], null, null, null,
      [58, 62, 65], null, null, null, [58, 62, 65], null, null, null,
      [60, 64, 67], null, null, null, [60, 65, 69], null, null, null,
    ],
    perc: [
      'soft', null, 'shaker', null, 'wood', null, 'shaker', null,
      'soft', null, 'shaker', null, 'wood', null, 'shaker', null,
      'soft', null, 'shaker', null, 'wood', null, 'shaker', null,
      'soft', null, 'shaker', null, 'wood', null, null, null,
    ],
  },

  // 10. Museum Exhibits — Elegant Baroque Chamber Minuet (24 steps = 4 bars of 3/4)
  museum: {
    id: 'museum',
    title: 'Gallery Minuet',
    mood: 'Chamber Harp · G Minor',
    bpm: 98,
    melodyWave: 'triangle',
    harmonyWave: 'triangle',
    bassWave: 'sine',
    filterCutoff: 1900,
    melodyVol: 0.13,
    harmonyVol: 0.055,
    bassVol: 0.11,
    swing: 0,
    noteDecay: 0.44,
    melody: [
      79, null, 74, 75, 74, 72,
      70, null, 74, 77, null, null,
      75, null, 79, 82, 81, 79,
      78, null, 81, 79, null, null,
    ],
    bass: [
      55, null, null, 50, null, null,
      46, null, null, 53, null, null,
      48, null, null, 55, null, null,
      50, null, 54, 55, null, null,
    ],
    chords: [
      [62, 67, 70], null, null, null, [62, 67, 70], null,
      [58, 62, 65], null, null, null, [58, 62, 65], null,
      [60, 63, 67], null, null, null, [60, 63, 67], null,
      [62, 66, 69], null, null, [62, 67, 70], null, null,
    ],
  },

  // 11. Ring Designs — Sparkling Jewelry Box Waltz in Ab Major (24 steps)
  ring: {
    id: 'ring',
    title: 'Velvet Sparkle',
    mood: 'Music Box · Ab Major',
    bpm: 92,
    melodyWave: 'sine',
    harmonyWave: 'sine',
    bassWave: 'sine',
    filterCutoff: 2800,
    melodyVol: 0.135,
    harmonyVol: 0.06,
    bassVol: 0.09,
    swing: 0,
    noteDecay: 0.62,
    melody: [
      80, null, 84, 87, null, 84,
      85, null, 82, 80, null, null,
      82, null, 85, 89, null, 87,
      84, null, 82, 80, null, null,
    ],
    bass: [
      56, null, 63, null, 63, null,
      53, null, 60, null, 60, null,
      58, null, 65, null, 65, null,
      51, null, 58, null, 56, null,
    ],
    chords: [
      null, null, [63, 68, 72], null, [63, 68, 72], null,
      null, null, [65, 68, 72], null, [65, 68, 72], null,
      null, null, [65, 70, 73], null, [65, 70, 73], null,
      null, null, [63, 67, 70], null, [63, 68, 72], null,
    ],
  },

  // 12. World Food — Lively Bistro Mandolin & Walking Bass
  food: {
    id: 'food',
    title: 'Bistro Groove',
    mood: 'Lively Folk · D Major',
    bpm: 114,
    melodyWave: 'triangle',
    harmonyWave: 'sine',
    bassWave: 'triangle',
    filterCutoff: 2200,
    melodyVol: 0.14,
    harmonyVol: 0.06,
    bassVol: 0.11,
    swing: 0.12,
    noteDecay: 0.34,
    melody: [
      74, 78, 81, null, 83, 81, 78, null,
      79, 81, 79, 76, 74, null, 71, null,
      76, 79, 83, null, 81, 79, 78, null,
      76, 74, 73, 76, 74, null, null, null,
    ],
    bass: [
      50, null, 54, null, 57, null, 54, null,
      55, null, 59, null, 62, null, 59, null,
      52, null, 55, null, 59, null, 55, null,
      57, null, 55, null, 54, null, 50, null,
    ],
    chords: [
      null, null, [62, 66, 69], null, null, null, [62, 66, 69], null,
      null, null, [62, 67, 71], null, null, null, [62, 67, 71], null,
      null, null, [64, 67, 71], null, null, null, [64, 67, 71], null,
      null, null, [61, 64, 69], null, [62, 66, 69], null, null, null,
    ],
    perc: [
      'soft', null, 'wood', 'shaker', 'soft', null, 'wood', 'shaker',
      'soft', null, 'wood', 'shaker', 'soft', null, 'wood', 'shaker',
      'soft', null, 'wood', 'shaker', 'soft', null, 'wood', 'shaker',
      'soft', null, 'wood', 'shaker', 'soft', null, 'wood', null,
    ],
  },

  // 13. Cake Designs — Sweet French Patisserie Swing in E Major
  cake: {
    id: 'cake',
    title: 'Sugar Patisserie',
    mood: 'Sweet Swing · E Major',
    bpm: 106,
    melodyWave: 'sine',
    harmonyWave: 'triangle',
    bassWave: 'sine',
    filterCutoff: 2400,
    melodyVol: 0.14,
    harmonyVol: 0.06,
    bassVol: 0.1,
    swing: 0.16,
    noteDecay: 0.44,
    melody: [
      76, null, 80, 83, null, 85, 83, null,
      81, null, 80, 78, null, 76, null, null,
      78, null, 81, 85, null, 83, 81, null,
      80, 78, 76, 75, 76, null, null, null,
    ],
    bass: [
      52, null, null, 59, null, null, 52, null,
      49, null, null, 56, null, null, 49, null,
      54, null, null, 61, null, null, 54, null,
      59, null, null, 56, null, null, 52, null,
    ],
    chords: [
      [64, 68, 71], null, null, null, [64, 68, 71], null, null, null,
      [61, 64, 68], null, null, null, [61, 64, 68], null, null, null,
      [61, 66, 69], null, null, null, [61, 66, 69], null, null, null,
      [63, 66, 71], null, null, null, [64, 68, 71], null, null, null,
    ],
    perc: [
      'soft', null, 'shaker', null, 'wood', null, 'shaker', null,
      'soft', null, 'shaker', null, 'wood', null, 'shaker', null,
      'soft', null, 'shaker', null, 'wood', null, 'shaker', null,
      'soft', null, 'shaker', null, 'wood', null, null, null,
    ],
  },

  // 14. Market Kiosks & Stick Snacks — Festive Night Market Pentatonic Beat
  kiosk: {
    id: 'kiosk',
    title: 'Night Market Beat',
    mood: 'Festive Pentatonic · G',
    bpm: 118,
    melodyWave: 'triangle',
    harmonyWave: 'sine',
    bassWave: 'triangle',
    filterCutoff: 2300,
    melodyVol: 0.14,
    harmonyVol: 0.06,
    bassVol: 0.11,
    swing: 0.08,
    noteDecay: 0.3,
    melody: [
      79, 81, 83, null, 86, 83, 81, null,
      79, 76, 74, null, 76, 79, null, null,
      86, 83, 86, 88, 86, 83, 81, null,
      79, 81, 76, 74, 79, null, null, null,
    ],
    bass: [
      55, null, 55, null, 62, null, 59, null,
      52, null, 52, null, 59, null, 55, null,
      48, null, 55, null, 50, null, 57, null,
      55, null, 50, null, 55, null, null, null,
    ],
    chords: [
      [62, 67, 71], null, null, null, [62, 67, 71], null, null, null,
      [59, 64, 67], null, null, null, [59, 64, 67], null, null, null,
      [60, 64, 67], null, null, null, [62, 66, 69], null, null, null,
      [62, 67, 71], null, null, null, null, null, null, null,
    ],
    perc: [
      'soft', 'shaker', 'wood', null, 'soft', 'shaker', 'wood', 'shaker',
      'soft', 'shaker', 'wood', null, 'soft', 'shaker', 'wood', null,
      'soft', 'shaker', 'wood', null, 'soft', 'shaker', 'wood', 'shaker',
      'soft', 'shaker', 'wood', null, 'soft', null, 'wood', null,
    ],
  },

  // 15. Companies — Crisp Modern Minimalist Tech-Piano Focus in Bb Major
  company: {
    id: 'company',
    title: 'Skyline Focus',
    mood: 'Modern Minimal · Bb Major',
    bpm: 105,
    melodyWave: 'sine',
    harmonyWave: 'triangle',
    bassWave: 'sine',
    filterCutoff: 1900,
    melodyVol: 0.135,
    harmonyVol: 0.065,
    bassVol: 0.11,
    swing: 0,
    noteDecay: 0.4,
    melody: [
      74, 77, 82, null, 81, 77, 74, null,
      75, 79, 82, null, 79, null, 77, null,
      74, 77, 84, null, 82, 81, 77, null,
      79, 77, 75, 74, 70, null, null, null,
    ],
    bass: [
      46, null, 46, null, 53, null, null, null,
      51, null, 51, null, 58, null, null, null,
      55, null, 55, null, 53, null, null, null,
      48, null, 53, null, 46, null, null, null,
    ],
    chords: [
      [58, 62, 65, 69], null, null, null, null, null, null, null,
      [58, 63, 67, 70], null, null, null, null, null, null, null,
      [58, 62, 67], null, null, null, [57, 60, 65], null, null, null,
      [58, 60, 63, 67], null, null, null, [58, 62, 65], null, null, null,
    ],
    perc: [
      'soft', null, 'shaker', null, 'wood', null, 'shaker', null,
      'soft', null, 'shaker', null, 'wood', null, 'shaker', null,
      'soft', null, 'shaker', null, 'wood', null, 'shaker', null,
      'soft', null, 'shaker', null, 'wood', null, 'shaker', null,
    ],
  },

  // 16. Wild Animals — Warm Savanna Kalimba & Wooden Percussion in F Pentatonic
  animal: {
    id: 'animal',
    title: 'Savanna Sunrise',
    mood: 'Kalimba & Marimba · F',
    bpm: 110,
    melodyWave: 'triangle',
    harmonyWave: 'sine',
    bassWave: 'sine',
    filterCutoff: 2050,
    melodyVol: 0.145,
    harmonyVol: 0.065,
    bassVol: 0.11,
    swing: 0.06,
    noteDecay: 0.36,
    melody: [
      77, 81, 84, null, 81, 79, 77, null,
      74, 77, 79, null, 81, null, 77, null,
      86, 84, 81, null, 79, 81, 84, null,
      81, 79, 77, 74, 77, null, null, null,
    ],
    bass: [
      53, null, null, 60, null, null, 53, null,
      50, null, null, 57, null, null, 50, null,
      46, null, null, 53, null, null, 48, null,
      53, null, null, 60, null, null, 53, null,
    ],
    chords: [
      [60, 65, 69], null, null, [60, 65, 69], null, null, null, null,
      [57, 62, 65], null, null, [57, 62, 65], null, null, null, null,
      [58, 62, 65], null, null, null, [60, 64, 67], null, null, null,
      [60, 65, 69], null, null, null, null, null, null, null,
    ],
    perc: [
      'soft', null, 'wood', 'wood', null, 'shaker', 'wood', null,
      'soft', null, 'wood', 'shaker', null, 'wood', 'shaker', null,
      'soft', null, 'wood', 'wood', null, 'shaker', 'wood', null,
      'soft', null, 'wood', 'shaker', 'soft', null, null, null,
    ],
  },
};

export const ALL_MUSIC_TRACKS: MusicTrackMeta[] = (
  Object.keys(TRACKS) as MusicTrackId[]
).map((id) => ({
  id,
  title: TRACKS[id].title,
  mood: TRACKS[id].mood,
  bpm: TRACKS[id].bpm,
}));

export function getMusicTrackMeta(id: MusicTrackId): MusicTrackMeta {
  const t = TRACKS[id] ?? TRACKS.menu;
  return { id: t.id, title: t.title, mood: t.mood, bpm: t.bpm };
}

class MusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private schedulerId: number | null = null;
  private currentTrackId: MusicTrackId = 'menu';
  private currentLevelId = 1;
  private stepIndex = 0;
  private nextNoteTime = 0;
  private _enabled = true;
  private _volume = 0.5;
  private isPlaying = false;
  private unlocked = false;
  private hiddenPaused = false;

  constructor() {
    if (typeof window !== 'undefined') {
      const unlockHandler = () => {
        this.unlocked = true;
        this.ensureContext();
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        if (this._enabled && !this.isPlaying && !this.hiddenPaused) {
          this.startScheduler();
        }
      };
      window.addEventListener('pointerdown', unlockHandler, { passive: true });
      window.addEventListener('keydown', unlockHandler, { passive: true });

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          this.hiddenPaused = true;
          this.stopScheduler();
          if (this.ctx && this.ctx.state === 'running') {
            this.ctx.suspend().catch(() => {});
          }
        } else {
          this.hiddenPaused = false;
          if (this._enabled && this.unlocked) {
            if (this.ctx && this.ctx.state === 'suspended') {
              this.ctx.resume().catch(() => {});
            }
            this.startScheduler();
          }
        }
      });
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this._enabled ? this.scaledVolume() : 0.0001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
      this.noiseBuffer = this.createNoiseBuffer(this.ctx);
    }
    return this.ctx;
  }

  private createNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * 0.08);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / length);
    }
    return buffer;
  }

  private scaledVolume(): number {
    // Keep background soundtrack gentle and cozy even at 100% slider
    return Math.max(0.0001, Math.min(1, this._volume) * 0.55);
  }

  public get enabled(): boolean {
    return this._enabled;
  }

  public setEnabled(enabled: boolean) {
    this._enabled = enabled;
    if (!enabled) {
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(0.0001, now, 0.08);
      }
      this.stopScheduler();
    } else if (this.unlocked && !this.hiddenPaused) {
      const ctx = this.ensureContext();
      if (ctx && this.masterGain) {
        if (ctx.state === 'suspended') {
          ctx.resume().catch(() => {});
        }
        const now = ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(this.scaledVolume(), now, 0.14);
      }
      this.startScheduler();
    }
  }

  public setVolume(volume: number) {
    this._volume = Math.max(0, Math.min(1, volume));
    if (this.ctx && this.masterGain && this._enabled) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(this.scaledVolume(), now, 0.06);
    }
  }

  public setTrack(trackId: MusicTrackId, levelId = 1) {
    const changed = trackId !== this.currentTrackId || levelId !== this.currentLevelId;
    this.currentTrackId = trackId;
    this.currentLevelId = levelId;

    if (changed) {
      this.stepIndex = 0;
      if (this.ctx && this.masterGain && this._enabled && this.isPlaying) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(0.04, now, 0.06);
        this.masterGain.gain.setTargetAtTime(this.scaledVolume(), now + 0.14, 0.16);
        this.nextNoteTime = now + 0.12;
      }
    }

    if (this._enabled && this.unlocked && !this.hiddenPaused && !this.isPlaying) {
      this.startScheduler();
    }
  }

  /** Subtle transposition across repeat visits to a world so higher levels feel fresh */
  private getLevelTranspose(): number {
    if (this.currentTrackId === 'menu') return 0;
    const cycle = Math.floor((Math.max(1, this.currentLevelId) - 1) / 16) % 4;
    const offsets = [0, 2, -2, 1];
    return offsets[cycle] ?? 0;
  }

  private startScheduler() {
    if (this.isPlaying || !this._enabled || this.hiddenPaused) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.isPlaying = true;
    this.nextNoteTime = ctx.currentTime + 0.08;
    if (this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(this.scaledVolume(), ctx.currentTime, 0.18);
    }

    const lookAheadMs = 45;
    const scheduleAheadSec = 0.18;

    const tick = () => {
      if (!this.isPlaying || !this.ctx || !this._enabled) return;
      if (this.ctx.state !== 'running') return;

      const track = TRACKS[this.currentTrackId] ?? TRACKS.menu;
      const stepCount = track.melody.length;
      const baseStepSec = 60 / track.bpm / 2; // eighth note

      while (this.nextNoteTime < this.ctx.currentTime + scheduleAheadSec) {
        const idx = this.stepIndex % stepCount;
        const swingOffset = idx % 2 === 1 ? baseStepSec * track.swing : 0;
        this.scheduleStep(track, idx, this.nextNoteTime + swingOffset);
        this.nextNoteTime += baseStepSec;
        this.stepIndex = (this.stepIndex + 1) % stepCount;
      }
    };

    this.schedulerId = window.setInterval(tick, lookAheadMs);
  }

  private stopScheduler() {
    if (this.schedulerId !== null) {
      clearInterval(this.schedulerId);
      this.schedulerId = null;
    }
    this.isPlaying = false;
  }

  private scheduleStep(track: TrackComposition, idx: number, time: number) {
    if (!this.ctx || !this.masterGain) return;
    const transpose = this.getLevelTranspose();

    const melodyNote = track.melody[idx];
    if (melodyNote !== null && melodyNote !== undefined) {
      this.playVoice(
        midiToFreq(melodyNote + transpose),
        time,
        track.noteDecay,
        track.melodyWave,
        track.melodyVol,
        track.filterCutoff
      );
    }

    const bassNote = track.bass[idx];
    if (bassNote !== null && bassNote !== undefined) {
      this.playVoice(
        midiToFreq(bassNote + transpose),
        time,
        track.noteDecay * 1.15,
        track.bassWave,
        track.bassVol,
        Math.min(900, track.filterCutoff)
      );
    }

    const chord = track.chords[idx];
    if (chord && chord.length > 0) {
      const perNoteVol = track.harmonyVol / Math.sqrt(chord.length);
      for (const n of chord) {
        this.playVoice(
          midiToFreq(n + transpose),
          time,
          track.noteDecay * 1.9,
          track.harmonyWave,
          perNoteVol,
          Math.min(1500, track.filterCutoff),
          0.045
        );
      }
    }

    const hit = track.perc?.[idx];
    if (hit) {
      this.playPerc(hit, time);
    }
  }

  private playVoice(
    freq: number,
    time: number,
    duration: number,
    wave: OscillatorType,
    volume: number,
    cutoff: number,
    attack = 0.018
  ) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = wave;
    osc.frequency.setValueAtTime(freq, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, time);
    filter.Q.setValueAtTime(0.7, time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(volume, time + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(time);
    osc.stop(time + duration + 0.04);
  }

  private playPerc(hit: Exclude<PercHit, null>, time: number) {
    if (!this.ctx || !this.masterGain) return;

    if (hit === 'soft') {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(115, time);
      osc.frequency.exponentialRampToValueAtTime(48, time + 0.09);
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(0.09, time + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.11);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(time);
      osc.stop(time + 0.12);
      return;
    }

    if (hit === 'wood') {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(760, time);
      osc.frequency.exponentialRampToValueAtTime(480, time + 0.045);
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(0.045, time + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.055);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(time);
      osc.stop(time + 0.06);
      return;
    }

    if (hit === 'shaker' && this.noiseBuffer) {
      const src = this.ctx.createBufferSource();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      src.buffer = this.noiseBuffer;
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(4200, time);
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(0.025, time + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.05);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      src.start(time);
      src.stop(time + 0.06);
    }
  }
}

export const music = new MusicEngine();

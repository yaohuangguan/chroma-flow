import { Preset } from './types';

// Helper to create simple 2-stop linear gradients for presets
const createLinear = (start: string, end: string, angle: number): any => ({
  type: 'linear',
  angle,
  stops: [
    { id: '1', color: start, position: 0 },
    { id: '2', color: end, position: 100 }
  ]
});

export const POPULAR_PRESETS: Preset[] = [
  { name: "Neon Life", data: createLinear("#b53bff", "#56ccf2", 45) },
  { name: "Sunset Vibes", data: createLinear("#fa709a", "#fee140", 180) },
  { name: "Ocean Blue", data: createLinear("#2193b0", "#6dd5ed", 135) },
  { name: "Lush Green", data: createLinear("#11998e", "#38ef7d", 90) },
  { name: "Royal Gold", data: createLinear("#CAC531", "#F3F9A7", 45) },
  { name: "Deep Space", data: createLinear("#0f2027", "#2c5364", 60) },
  { name: "Sweet Morning", data: createLinear("#FF5F6D", "#FFC371", 90) },
  { name: "Kyoto", data: createLinear("#c21500", "#ffc500", 120) },
  { name: "Sublime Light", data: createLinear("#fc5c7d", "#6a82fb", 160) },
  { name: "Ohhappiness", data: createLinear("#00b09b", "#96c93d", 45) },
  { name: "Witching Hour", data: createLinear("#c31432", "#240b36", 180) },
  { name: "Azure Pop", data: createLinear("#ef32d9", "#89fffd", 135) },
];

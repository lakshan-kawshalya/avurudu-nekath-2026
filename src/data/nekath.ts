// src/data/nekath.ts

export type LanguageString = {
  en: string;
  si: string;
};

export interface NekathEvent {
  id: string;
  title: LanguageString;
  time: string; // ISO 8601 format with +05:30 for Sri Lanka
  duration?: LanguageString;
  action: LanguageString;
  color?: LanguageString;
  direction?: LanguageString;
}

export const nekathData: NekathEvent[] = [
  {
    id: "punya-kalaya",
    title: {
      en: "Punya Kalaya (Inauspicious Time)",
      si: "පුණ්‍ය කාලය",
    },
    time: "2026-04-14T03:08:00+05:30",
    duration: {
      en: "April 14, 3:08 AM to 3:56 PM",
      si: "අප්‍රේල් 14 පූර්වභාග 3:08 සිට අපරභාග 3:56 දක්වා",
    },
    action: {
      en: "Cease all work and engage in religious observances, spiritual activities, and traditional games.",
      si: "සියලු වැඩ අත්හැර ආගමික වතාවත්වල සහ ආධ්‍යාත්මික කටයුතුවල නිරත වන්න.",
    },
  },
  {
    id: "new-year-dawn",
    title: {
      en: "Dawn of the New Year",
      si: "අලුත් අවුරුදු උදාව",
    },
    time: "2026-04-14T09:32:00+05:30",
    action: {
      en: "The astrological transition from the old solar year (Meena) to the new solar year (Mesha).",
      si: "පරණ අවුරුද්ද ගෙවී අලුත් අවුරුද්ද උදාවීම.",
    },
  },
  {
    id: "cooking",
    title: {
      en: "Lighting the Hearth & Cooking",
      si: "ලිප ගිනි මෙලවීම සහ ආහාර පිසීම",
    },
    time: "2026-04-14T10:51:00+05:30",
    action: {
      en: "Clad in red, face the South, light the hearth, and prepare milk rice alongside traditional sweets.",
      si: "රක්ත වර්ණ වස්ත්‍රාභරණයෙන් සැරසී දකුණු දිශාව බලා ලිප් බැඳ ගිනි මොළවා කිරිබතක් සහ කැවිලි පිළියෙල කරගන්න.",
    },
    color: {
      en: "Red",
      si: "රතු (රක්ත වර්ණ)",
    },
    direction: {
      en: "South",
      si: "දකුණ",
    },
  },
  {
    id: "work-and-eating",
    title: {
      en: "Commencing Work, Transactions & Eating",
      si: "වැඩ ඇල්ලීම, ගනුදෙනු කිරීම සහ ආහාර අනුභවය",
    },
    time: "2026-04-14T12:06:00+05:30",
    action: {
      en: "Clad in red and facing South, commence work, perform transactions, and partake in the first meal with the family.",
      si: "රක්ත වර්ණ වස්ත්‍රාභරණයෙන් සැරසී දකුණු දිශාව බලා සියලු වැඩ අල්ලා ගනුදෙනු කොට ආහාර අනුභව කරන්න.",
    },
    color: {
      en: "Red",
      si: "රතු (රක්ත වර්ණ)",
    },
    direction: {
      en: "South",
      si: "දකුණ",
    },
  },
  {
    id: "anointing-oil",
    title: {
      en: "Anointing Oil",
      si: "හිස තෙල් ගෑම",
    },
    time: "2026-04-15T06:55:00+05:30",
    action: {
      en: "Clad in green, face East. Place Kohomba leaves on the head, Kolong leaves under the feet, and anoint oil mixed with Nanu before bathing.",
      si: "කොළ පැහැති වස්ත්‍රාභරණයෙන් සැරසී නැගෙනහිර දිශාව බලා හිසට කොහොඹපත් ද පයට කොළොන් පත් ද තබා තෙල් සහ නානු ගල්වා ස්නානය කරන්න.",
    },
    color: {
      en: "Green",
      si: "කොළ (පච්ච වර්ණ)",
    },
    direction: {
      en: "East",
      si: "නැගෙනහිර",
    },
  },
  {
    id: "leaving-for-work",
    title: {
      en: "Leaving for Work",
      si: "රැකීරක්ෂා සඳහා පිටත්ව යෑම",
    },
    time: "2026-04-20T06:27:00+05:30",
    action: {
      en: "Clad in white, partake in milk rice and sweets, and set off for employment facing the South.",
      si: "ස්වේත වර්ණ වස්ත්‍රාභරණයෙන් සැරසී කිරි බතක් සහ කැවිලි අනුභව කර දකුණු දිශාව බලා රැකීරක්ෂා සඳහා පිටත්ව යන්න.",
    },
    color: {
      en: "White",
      si: "සුදු (ස්වේත වර්ණ)",
    },
    direction: {
      en: "South",
      si: "දකුණ",
    },
  },
  {
    id: "planting-tree",
    title: {
      en: "Planting of Tree Saplings",
      si: "පැළ සිටුවීම",
    },
    time: "2026-04-23T09:01:00+05:30",
    action: {
      en: "Clad in golden attire, face North and plant a fruit-bearing or medically valuable tree sapling.",
      si: "රන්වන් පැහැති වස්ත්‍රාභරණයෙන් සැරසී උතුරු දිශාව බලා පැළ සිටුවීම මැනවි.",
    },
    color: {
      en: "Golden / Yellow",
      si: "රන්වන්",
    },
    direction: {
      en: "North",
      si: "උතුර",
    },
  },
];

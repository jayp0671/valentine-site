export type SlideId =
  | "TITLE"
  | "MORNING"
  | "READY"
  | "BRUNCH"
  | "INBETWEEN"
  | "GIFTS"
  | "DINNER"
  | "AFTER"
  | "PRIVATE"
  | "END";

export type Slide = {
  id: SlideId;

  // Top metadata (shown on EVERY slide)
  chapter?: string;  // ex: "Morning", "Midday", "Evening"
  time?: string;       // ex: "Morning", "Late Afternoon", "8:00 PM"
  location?: string;   // ex: "Shirreff Hall B9"
  dressCode?: string;  // ex: "Cozy", "Towels", "Dazzling"

  // Content
  title: string;
  lines: string[];

  // Next button label
  cta?: string;

  mood:
    | "BLACK"
    | "CURTAIN_DAWN"
    | "STEAM"
    | "BRUNCH_SOFT"
    | "TV_GLOW"
    | "CANDLE"
    | "BOKEH"
    | "CITY"
    | "GOLD_FRAME"
    | "REVEAL_NIGHT";
};

export const SLIDES: Slide[] = [
  {
    id: "TITLE",
    chapter: "Daylight",
    time: "Morning",
    location: "Halifax, NS • Shirreff Hall B9",
    dressCode: "Cozy / Matching PJs / Naked",
    title: "Valentine’s Day",
    lines: [
  "Doors closed. Phones down. Curtains drawn.",
  "Just us, wrapped tight, kissing slow as we wake up."
],
    cta: "Arrive",
    mood: "BLACK",
  },

  {
    id: "MORNING",
    chapter: "Morning",
    time: "Morning",
    location: "Shirreff Hall B9",
    dressCode: "Blanket mode",
    title: "Wake Up",
    lines: ["Doom scrolling under the covers.", "Hands wandering, gentle touches, sloppy kisses.", "Soft moans from wet/passionate fingering."],
    cta: "Next moment",
    mood: "CURTAIN_DAWN",
  },

  {
    id: "READY",
    chapter: "Morning",
    time: "Late Morning",
    location: "Bathroom / mirror",
    dressCode: "Towels + music",
    title: "Getting Ready",
    lines: [
      "Steam everywhere, lips finding each other.",
      "Towels on, music loud, bodies moving close.",
      "We choose each other’s fits, watching every second."
    ],
    cta: "Continue",
    mood: "STEAM",
  },

  {
    id: "BRUNCH",
    chapter: "Midday",
    time: "Midday",
    location: "Room / pickup downstairs",
    dressCode: "Soft casual",
    title: "Brunch",
    lines: [
      "Avocado toast, feta, hot chocolate, black coffee?",
      "We should behave. We don’t.",
      "Elevator doors shut, our tongues find each other again."
    ],
    cta: "Next",
    mood: "BRUNCH_SOFT",
  },

  {
    id: "INBETWEEN",
    chapter: "Midday",
    time: "Afternoon",
    location: "Lounge",
    dressCode: "Comfy",
    title: "The In-Between",
    lines: [
      "Brunch and Barbie Life in the Dreamhouse.",
      "Food in our hands, but we're hungry for each other.",
      "Raquelle gets jealous, we make out ;)"
    ],
    cta: "Next",
    mood: "TV_GLOW",
  },

  {
    id: "GIFTS",
    chapter: "Midday",
    time: "Late Afternoon",
    location: "Shirreff Hall B9",
    dressCode: "Comfy",
    title: "This Part Matters",
    lines: [
      "Back downstairs, the room glowing just for us.",
      "Gifts opened, deep talks, laughter that keeps going.",
      "You say goodnight to your parents, then it’s just us again."
    ],
    cta: "Tonight",
    mood: "CANDLE",
  },

  {
    id: "DINNER",
    chapter: "Boujee",
    time: "Evening",
    location: "CUT Steakhouse, Halifax, NS",
    dressCode: "Formal",
    title: "Dinner",
    lines: [
      "Wine, margaritas, yummy food, dessert already ordered :)",
      "Kisses while we wait, feeding each other once it arrives.",
      "Hands across the table, photos for your feed, talking through the whole year."
    ],
    cta: "After",
    mood: "BOKEH",
  },

  {
    id: "AFTER",
    chapter: "After",
    time: "Night",
    location: "Outside (weather permitting) / back to the room",
    dressCode: "Back to cozy",
    title: "After",
    lines: [
      "A quiet walk if the night allows, or back to dorm.",
      "Grey Goose out, shots poured, laughter softening the edges.",
      "Date-night outfits come off slowly, piece by piece."
    ],
    cta: "One more thing",
    mood: "CITY",
  },

  {
    id: "PRIVATE",
    chapter: "Private",
    time: "Late Night",
    location: "Shirreff Hall B9",
    dressCode: "Dress/Naked",
    title: "Just Us",
    lines: [
      "Shots burn down, clothes hit the floor.",
      "Hands grip harder, kisses get sloppy, sex turns desperate.",
      "Moans blur into breath, messy mouths, cum-soft whispers by heat and need.",
      "We pass out tangled, wrecked, still tasting each other."
    ],
    cta: "Finish",
    mood: "GOLD_FRAME",
  },

  {
    id: "END",
    chapter: "Private",
    time: "End",
    location: "Together.",
    dressCode: "None",
    title: "II.XIV.MMXXVI",
    lines: [],
    mood: "BLACK",
  },
];

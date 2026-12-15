import { media } from "./media";

export const baseStats = { hp: 100, ec: 0, lp: 0, equippedSkills: 2, maxSkills: 5 } as const;

export type Skill = {
  name: string;
  key: string;
  kind: string;
  damage?: string;
  healing?: string;
  cooldown: string;
  description: string;
  visual: string;
};

export type Character = {
  id: string;
  name: string;
  title: string;
  image: string;
  sprite: string;
  theme: string;
  affinity: string;
  role: string;
  signature: string;
  quote: string;
  biography: string;
  personality: string;
  skills: Skill[];
};

const echoStrikes = "Six successive strikes, 16 damage each (96 total potential).";

export const characters: Character[] = [
  {
    id: "corazon",
    name: "CORAZON",
    title: "The Frostbound",
    image: media.animeCorazon,
    sprite: media.heroCorazon,
    theme: "corazon",
    affinity: "Ice",
    role: "Control / Burst",
    signature: "62",
    quote: "I learned to preserve everything. I was too late to save anything.",
    biography:
      "Corazon was a lonely student who spent years chasing the secret of ice, hoping its power could keep those he loved from being lost. When he finally mastered it, he discovered that he had already lost everything. Inside the cursed department, his frozen magic becomes both a shield and a reckoning.",
    personality:
      "Reserved, introspective, and fiercely loyal beneath a distant exterior. He measures every word, but acts without hesitation when someone is in danger.",
    skills: [
      {
        name: "Ice Crown",
        key: "Q / A",
        kind: "Signature spell",
        damage: "62",
        cooldown: "8 sec",
        description:
          "Corazon raises a glacial crown that freezes the boss in place and detonates in a burst of razor-edged frost.",
        visual: "Crystalline crown · cyan snowflakes · frozen enemy pose",
      },
      {
        name: "Hollow Dream",
        key: "E",
        kind: "Sustained spell",
        damage: echoStrikes,
        cooldown: "6 sec",
        description:
          "A sequence of spectral ice strikes crosses the arena, turning Corazon's grief into relentless pressure.",
        visual: "Blue-white projectiles · snow bursts · echoing impacts",
      },
    ],
  },
  {
    id: "astraea",
    name: "ASTRAEA",
    title: "The Thorned Saint",
    image: media.animeAstraea,
    sprite: media.heroAstraea,
    theme: "astraea",
    affinity: "Roses",
    role: "Support / Volley",
    signature: "105",
    quote: "A rose does not apologize for its thorns.",
    biography:
      "Astraea was a quiet girl who rarely spoke, but found in roses a language of her own and a silent strength. She turns thorns into swords and petals into healing, protecting those she loves and making anyone who hurts them pay the price.",
    personality:
      "Gentle in manner and uncompromising in defense of others. Her silence hides a precise, determined will rather than uncertainty.",
    skills: [
      {
        name: "Crimson Petals",
        key: "Q / A",
        kind: "Signature spell",
        damage: "7 petals × 15 (105 total)",
        cooldown: "8 sec",
        description:
          "Seven staggered crimson petals sweep toward the target at different heights, creating a beautiful and deadly volley.",
        visual: "Spiraling rose petals · crimson halo · flowering impact",
      },
      {
        name: "Rose's Embrace",
        key: "E",
        kind: "Restoration spell",
        healing: "32 HP to nearby allies",
        cooldown: "6 sec",
        description:
          "A living ring of roses restores Astraea and every standing ally within her embrace.",
        visual: "Green healing ring · rising petals · soft pink light",
      },
    ],
  },
  {
    id: "azeal",
    name: "AZEAL",
    title: "The Echo Seeker",
    image: media.animeAzeal,
    sprite: media.heroAzeal,
    theme: "azeal",
    affinity: "Sound",
    role: "Burst / Disruption",
    signature: "88",
    quote: "The past is loud. I learned to answer it.",
    biography:
      "In a city whose noise never settles, Azeal caught the echoes of the past that everyone else ignores and learned to shape them into waves of sound. He no longer uses them merely to remember what has passed, but to survive what is yet to come.",
    personality:
      "Observant, restless, and direct. He listens before he acts, then commits with overwhelming force when the moment arrives.",
    skills: [
      {
        name: "Sonic Break",
        key: "Q / A",
        kind: "Signature spell",
        damage: "88",
        cooldown: "8 sec",
        description:
          "Azeal releases a focused sonic shockwave that crashes into the boss and drives it backward across the arena.",
        visual: "Golden concentric rings · cyan frequencies · heavy recoil",
      },
      {
        name: "Last Echo",
        key: "E",
        kind: "Sustained spell",
        damage: echoStrikes,
        cooldown: "6 sec",
        description:
          "A pulsing field of sound repeats six attacks while a wall of vibrating frequencies dominates the battlefield.",
        visual: "Equalizer pillars · gold and cyan waves · repeated strikes",
      },
    ],
  },
  {
    id: "mel",
    name: "MEL",
    title: "The Between-Worlds",
    image: media.animeMel,
    sprite: media.heroMel,
    theme: "mel",
    affinity: "Void & Wind",
    role: "Multi-strike / Mobility",
    signature: "112",
    quote: "I do not remember the truth. I remember that it was taken.",
    biography:
      "Mel is a strange girl who drifted between worlds, chasing a forgotten truth whose features even she cannot remember. She carries violet lightning and a restless wind in her hands, pursuing a secret that may finally reveal who she is.",
    personality:
      "Curious, elusive, and quietly defiant. She feels half-present in ordinary space, yet utterly certain when following a mystery.",
    skills: [
      {
        name: "Void Lightning",
        key: "Q / A",
        kind: "Signature spell",
        damage: "40 + two strikes × 36 (112 total)",
        cooldown: "8 sec",
        description:
          "A violet crystal calls down a branching lightning strike followed by two rapid aftershocks.",
        visual: "Violet crystal · jagged lightning · three-stage impact",
      },
      {
        name: "Eternal Wind",
        key: "E",
        kind: "Sustained spell",
        damage: echoStrikes,
        cooldown: "6 sec",
        description:
          "Restless wind rings spiral through the arena, repeating damage and forcing the enemy backward.",
        visual: "Elliptical wind rings · violet sparks · sustained push",
      },
    ],
  },
];

export type Boss = {
  id: string;
  name: string;
  title: string;
  subject: string;
  floor: string;
  image: string;
  arena: string;
  theme: string;
  track: string;
  origin: string;
  description: string;
  moves: { name: string; damage: number; effect: string; counter: string }[];
};

export const bosses: Boss[] = [
  {
    id: "linus",
    name: "LINUS",
    title: "The OS Lord",
    subject: "Operating Systems",
    floor: "Ground floor",
    image: media.animeLinus,
    arena: media.arenaLinus,
    theme: "linus",
    track: media.linusTheme,
    origin:
      "Linus saw students as people evading responsibility and unworthy of his effort. Beneath that judgment lived another desire: a world without pressure, examinations, or fatigue—a world of eternal pleasure.",
    description:
      "Now a digital sovereign in a ruined computer laboratory, Linus turns windows, blades, and system lasers into instruments of judgment. His curse makes escape feel easier than effort.",
    moves: [
      { name: "Windows Blade", damage: 19, effect: "Falling digital windows strike a marked zone.", counter: "Move or jump" },
      { name: "System Laser", damage: 26, effect: "A directed system beam cuts across the arena.", counter: "Move or jump" },
      { name: "Windows Blade · Split", damage: 22, effect: "Five separated impact zones restrict safe ground.", counter: "Read the markers" },
      { name: "System Laser · Overload", damage: 32, effect: "An arena-spanning horizontal laser overloads the system.", counter: "Jump" },
    ],
  },
  {
    id: "al-khawarizmi",
    name: "AL-KHAWARIZMI",
    title: "The King of Algorithms",
    subject: "Algorithms",
    floor: "First floor",
    image: media.animeAlKhawarizmi,
    arena: media.arenaAlKhawarizmi,
    theme: "al-khawarizmi",
    track: media.algorithmsTheme,
    origin:
      "Al-Khawarizmi became indifferent to his students' fate. Success and failure ceased to matter to him; in his eyes, nothing deserved his concern any longer.",
    description:
      "The curse elevated that apathy into absolute procedure. In a ruined lecture hall, he grades living students through equations, examinations, and merciless algorithmic judgment.",
    moves: [
      { name: "Exam Domination", damage: 22, effect: "Cursed examination papers crash onto marked positions.", counter: "Move or jump" },
      { name: "Exam Domination · Retake", damage: 20, effect: "A second marked strike punishes predictable movement.", counter: "Change position" },
      { name: "Algorithm Judgment", damage: 26, effect: "Mathematical symbols erupt across five zones.", counter: "Find the gap" },
      { name: "Algorithm Judgment · Final", damage: 34, effect: "The final equation consumes the full arena.", counter: "Jump" },
    ],
  },
  {
    id: "akasha",
    name: "AKASHA",
    title: "The Queen of Pain",
    subject: "English",
    floor: "Second floor",
    image: media.animeAkasha,
    arena: media.arenaAkasha,
    theme: "akasha",
    track: media.akashaTheme,
    origin:
      "Akasha believed humiliation and fear were the surest ways to force students into discipline and obedience. The curse gave that conviction a monstrous form.",
    description:
      "She rules the highest chamber as the Disciplinary Chancellor, surrounded by chains and glowing verdicts. Hers is the final authority between the students and the truth behind their imprisonment.",
    moves: [
      { name: "Disciplinary Verdict", damage: 25, effect: "A golden verdict slams into the active student's position.", counter: "Move or jump" },
      { name: "False Accusation", damage: 20, effect: "Crimson accusations pursue multiple members of the party.", counter: "Keep moving" },
      { name: "Suspension Chains", damage: 22, effect: "Three chains seal neighboring sections of the floor.", counter: "Read the markers" },
      { name: "Final Judgment", damage: 32, effect: "Akasha delivers an arena-wide sentence.", counter: "Jump" },
    ],
  },
];

export const locations = [
  {
    id: "campus",
    name: "University Campus",
    kicker: "The threshold",
    image: media.campusMap,
    description:
      "The familiar avenues of Hassiba Ben Bouali University become uncanny after the disappearances. Empty buildings, wind through the trees, and a single lit department lead toward the mystery.",
    details: ["Central avenue", "Faculty of Arabic Literature", "Computer Science entrance", "The Department Guard"],
  },
  {
    id: "ground",
    name: "Ground Floor",
    kicker: "The first examination",
    image: media.groundFloor,
    description:
      "Beyond the blue doors, the circular atrium and its glowing crest connect classrooms and computer laboratories. Linus waits where ordinary study has become a digital ritual.",
    details: ["Department crest", "Computer workstations", "Lecture rooms", "Linus's laboratory"],
  },
  {
    id: "first",
    name: "First Floor",
    kicker: "The rules of judgment",
    image: media.firstFloor,
    description:
      "Ironwork balconies overlook the crest below. Classrooms and shared workbenches remain ready for students who will never return, while Al-Khawarizmi prepares his next examination.",
    details: ["Atrium balcony", "Classroom whiteboards", "Computer lab benches", "Al-Khawarizmi's hall"],
  },
  {
    id: "second",
    name: "Second Floor",
    kicker: "The final authority",
    image: media.secondFloor,
    description:
      "A candlelit library crowns the cursed department. Between the reading tables and towering shelves, Akasha guards the last threshold to the truth.",
    details: ["Library double doors", "Candlelit reading room", "Librarian's desk", "Akasha's chamber"],
  },
];

export const developers = ["MEZOUAR ABDESSAMAD", "ABDOUN YASSER", "MANSOURI MANAR", "LABOUB ANAGHIM"];

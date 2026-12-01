export interface ControlRow {
  player: string;
  keys: string;
  action: string;
}

export interface GameEntry {
  slug: string;
  title: string;
  tagline: string;
  embedUrl: string;
  coverImage: string;
  players: string;
  badge: string;
  accent: string;
  rating: string;
  plays: string;
  description: string;
  controls: ControlRow[];
  tips: string[];
}

export const MAIN_GAME: GameEntry = {
  slug: 'house-of-hazards',
  title: 'House of Hazards',
  tagline: 'Complete household chores while dodging deadly traps set by your friends.',
  embedUrl: 'https://www.twoplayergames.org/embed/house-of-hazards',
  coverImage: 'https://images.twoplayergames.org/files/games/o1/House_of_Hazards/house-of-hazards.jpg?auto=format&w=600',
  players: '1–4 Players',
  badge: 'Flagship Party Game',
  accent: '#F59E0B',
  rating: '4.9',
  plays: '2.4M',
  description:
    'House of Hazards is a hilarious local multiplayer physics party game where up to four players race to finish everyday household tasks—making coffee, checking the mailbox, watering flowers, or grabbing a snack—while eliminated opponents and the house itself unleash ruthless traps. Watch out for swinging lamps, flying toast, laser-shooting faucets, and collapsing floorboards!',
  controls: [
    {
      player: 'Player 1',
      keys: 'A / D · W · S',
      action: 'Move Left / Right · Jump · Crouch / Trigger Hazard',
    },
    {
      player: 'Player 2',
      keys: 'J / L · I · K',
      action: 'Move Left / Right · Jump · Crouch / Trigger Hazard',
    },
    {
      player: 'Player 3',
      keys: '← / → · ↑ · ↓',
      action: 'Move Left / Right · Jump · Crouch / Trigger Hazard',
    },
    {
      player: 'Player 4',
      keys: 'Gamepad / Shared Keys',
      action: 'Supports USB/Bluetooth controllers for 4-player couch chaos',
    },
  ],
  tips: [
    'Wait a split-second before rushing through doorways—falling ceiling lights and swinging cabinets often trigger right after a round starts.',
    'When you are eliminated early, use the hazard buttons on the sidelines to snipe the remaining players with toasters and water jets.',
    'Time your crouch (S / K / Down) to slide underneath horizontal projectiles and grab knocked-out rivals to toss them into traps.',
    'In Time Trial mode, memorize the fixed trap intervals so you can chain chores without losing momentum.',
  ],
};

export const SIMILAR_GAMES: GameEntry[] = [
  {
    slug: 'rooftop-snipers',
    title: 'Rooftop Snipers',
    tagline: 'Two-button ragdoll physics duel high above the city skyline.',
    embedUrl: 'https://www.twoplayergames.org/embed/rooftop-snipers',
    coverImage: 'https://images.twoplayergames.org/files/games/other/Rooftop_Snipers/rooftop-snipers-v6.jpg?auto=format&w=600',
    players: '1–2 Players',
    badge: 'Physics Duel',
    accent: '#EF4444',
    rating: '4.8',
    plays: '1.8M',
    description:
      'Rooftop Snipers strips competitive shooting down to pure slapstick physics. Jump and aim with just two buttons to knock your opponent off the roof while dodging beach balls, tomahawks, and sudden platform shifts.',
    controls: [
      { player: 'Player 1', keys: 'W · E', action: 'Jump · Hold to Aim & Release to Shoot' },
      { player: 'Player 2', keys: 'I · O', action: 'Jump · Hold to Aim & Release to Shoot' },
    ],
    tips: [
      'Hold your shot slightly longer to angle your barrel upward when your rival jumps.',
      'Use recoil from your own rifle to hop backward away from the roof edge.',
      'Watch out for random environmental modifiers like low gravity or flying obstacles.',
    ],
  },
  {
    slug: 'getaway-shootout',
    title: 'Getaway Shootout',
    tagline: 'Chaotic physics race to the extraction chopper with wacky weapons.',
    embedUrl: 'https://www.twoplayergames.org/embed/getaway-shootout',
    coverImage: 'https://images.twoplayergames.org/files/games/other/Getaway_Shootout/getaway-shootout-v3.jpg?auto=format&w=600',
    players: '1–2 Players',
    badge: 'Physics Race',
    accent: '#F97316',
    rating: '4.8',
    plays: '1.5M',
    description:
      'Race three rivals to the getaway vehicle in Getaway Shootout! You can only hop left or right using momentum-based controls while grabbing power-ups, shotguns, and rocket launchers to blast opponents out of the lead.',
    controls: [
      { player: 'Player 1', keys: 'W / E · R', action: 'Hop Left / Right · Use Weapon / Power-Up' },
      { player: 'Player 2', keys: 'I / O · P', action: 'Hop Left / Right · Use Weapon / Power-Up' },
    ],
    tips: [
      'Short taps keep your character upright and fast across flat rooftops.',
      'Save explosive power-ups for the final stretch right before the helicopter.',
      'Use shield and speed boosts to survive ambushes on narrow bridges.',
    ],
  },
  {
    slug: 'basket-random',
    title: 'Basket Random',
    tagline: 'Unpredictable one-button ragdoll basketball on changing courts.',
    embedUrl: 'https://www.twoplayergames.org/embed/basket-random',
    coverImage: 'https://images.twoplayergames.org/files/games/other/Basket_Random/basket-random-the-game.jpg?auto=format&w=600',
    players: '1–2 Players',
    badge: 'Ragdoll Sports',
    accent: '#FB923C',
    rating: '4.7',
    plays: '1.9M',
    description:
      'Every point in Basket Random scrambles the rules—long arms, heavy balls, icy floors, or tiny hoops. Mash a single key to leap, flail, and dunk your way to five points first.',
    controls: [
      { player: 'Player 1', keys: 'W', action: 'Jump & Shoot / Dunk' },
      { player: 'Player 2', keys: '↑', action: 'Jump & Shoot / Dunk' },
    ],
    tips: [
      'Release the jump key at the peak of your arc for cleaner long-range three-pointers.',
      'On icy courts, jump defensively near your own hoop to block wild bounces.',
    ],
  },
  {
    slug: 'soccer-random',
    title: 'Soccer Random',
    tagline: 'Floppy two-player physics soccer with wild weather and balls.',
    embedUrl: 'https://www.twoplayergames.org/embed/soccer-random',
    coverImage: 'https://images.twoplayergames.org/files/games/other/Soccer_Random/soccer-random-the-game.jpg?auto=format&w=600',
    players: '1–2 Players',
    badge: 'Ragdoll Sports',
    accent: '#10B981',
    rating: '4.7',
    plays: '1.6M',
    description:
      'Control two wobbly teammates with a single button in Soccer Random. Score five goals across snowy pitches, sandy beaches, and low-gravity stadiums where even a beach ball can decide the match.',
    controls: [
      { player: 'Player 1', keys: 'W', action: 'Jump & Kick' },
      { player: 'Player 2', keys: '↑', action: 'Jump & Kick' },
    ],
    tips: [
      'Time your kick right as the ball drops near midfield to launch unstoppable bicycle kicks.',
      'Avoid spamming jump when the ball is behind your keeper to prevent accidental own goals.',
    ],
  },
  {
    slug: 'boxing-random',
    title: 'Boxing Random',
    tagline: 'Hilarious ragdoll boxing rounds with rocket punches and springy arms.',
    embedUrl: 'https://www.twoplayergames.org/embed/boxing-random',
    coverImage: 'https://images.twoplayergames.org/files/games/other/Boxing_Random/boxing-random-the-game.jpg?auto=format&w=600',
    players: '1–2 Players',
    badge: 'Ragdoll Brawl',
    accent: '#EAB308',
    rating: '4.6',
    plays: '1.1M',
    description:
      'Step into the ring for chaotic one-button boxing! Each round introduces a new twist—from giant boxing gloves to slippery floors—making every knockout unpredictable and laugh-out-loud funny.',
    controls: [
      { player: 'Player 1', keys: 'W', action: 'Leap & Punch' },
      { player: 'Player 2', keys: '↑', action: 'Leap & Punch' },
    ],
    tips: [
      'Aim for headshots while your opponent is mid-fall for instant knockouts.',
      'When equipped with rocket fists, stay slightly back to snipe from range.',
    ],
  },
  {
    slug: 'gun-mayhem-2',
    title: 'Gun Mayhem 2',
    tagline: 'Fast-paced 2–4 player platform arena combat with explosive knockback.',
    embedUrl: 'https://www.twoplayergames.org/embed/gun-mayhem-2',
    coverImage: 'https://images.twoplayergames.org/files/games/o3/Gun-Mayhem-2.jpg?auto=format&w=600',
    players: '1–4 Players',
    badge: '4P Arena Chaos',
    accent: '#38BDF8',
    rating: '4.8',
    plays: '1.4M',
    description:
      'Like House of Hazards, Gun Mayhem 2 thrives on frantic couch multiplayer chaos. Battle up to four players across destructible platforms, grab random weapon crates, and blast rivals off the screen.',
    controls: [
      { player: 'Player 1', keys: '← → ↑ ↓ · Z / X', action: 'Move & Jump · Primary / Dynamite' },
      { player: 'Player 2', keys: 'A D W S · T / Y', action: 'Move & Jump · Primary / Dynamite' },
    ],
    tips: [
      'Always double-jump back toward the center platform after taking heavy knockback.',
      'Drop dynamite on narrow ledges to zone out aggressive melee or shotgun players.',
    ],
  },
  {
    slug: '12-minibattles',
    title: '12 MiniBattles',
    tagline: 'Rapid-fire collection of 2-player physics mini-games on one keyboard.',
    embedUrl: 'https://www.twoplayergames.org/embed/12-minibattles',
    coverImage: 'https://images.twoplayergames.org/files/games/o1/12_MiniBattles/12_MiniBattles.jpg?auto=format&w=600',
    players: '2 Players',
    badge: 'Party Collection',
    accent: '#A855F7',
    rating: '4.7',
    plays: '980K',
    description:
      'Can’t pick just one party showdown? 12 MiniBattles cycles through quick-fire 2-player physics challenges—from sumo shoving and cowboy duels to soccer and rooftop battles—using just one button per player.',
    controls: [
      { player: 'Player 1', keys: 'A', action: 'Action / Jump / Fire' },
      { player: 'Player 2', keys: 'L', action: 'Action / Jump / Fire' },
    ],
    tips: [
      'Pay attention to the 2-second rule preview before each mini-game starts.',
      'Hold vs. tap behaves differently in every event—adapt fast in the opening second!',
    ],
  },
];

export const ALL_GAMES: GameEntry[] = [MAIN_GAME, ...SIMILAR_GAMES];

export function getGameBySlug(slug: string): GameEntry | undefined {
  return ALL_GAMES.find((game) => game.slug === slug);
}

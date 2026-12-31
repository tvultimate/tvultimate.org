/**
 * Shared data for `/play/` and `/bsu/`.
 *
 * Owner context & goals:
 * - `/play/` is the public, nav-linked directory with equal representation
 *   across all Boise / Meridian / Nampa / Treasure Valley playing options.
 *   It is also the primary local SEO and Google Ad Grants recruiting landing
 *   page (paired with `/what-is-ultimate/` for brand-new players).
 * - `/bsu/` is a hidden (`noindex`, unlisted) QR-code landing page created for
 *   the Boise State Women's Basketball halftime mini-ultimate showcase. It
 *   spotlights Mamu Zaldi first, then lists local options for non-students.
 * - Always call the community server the "Ultimate in the Treasure Valley"
 *   Discord (not "Boise Ultimate Discord").
 * - Keep "High School Ultimate" (not "High School & Youth") on the card.
 * - Do NOT claim Seven Devils "never makes cuts" (they may hold tryouts/cuts
 *   in future seasons).
 * - Battle of Idaho's action photo has players on the left edge, so crop with
 *   `position: 'left bottom'`.
 */

import { images } from './org';

export const treasureValleyDiscord = 'https://discord.gg/3fftzfpkUT';

export const generalPlayHero = {
  eyebrow: 'Boise · Meridian · Nampa · Treasure Valley',
  title: 'Ultimate Frisbee in Boise & the Treasure Valley',
  lede:
    'Whether you are brand new to throwing a disc or looking for competitive regional club play, there is a welcoming place to play ultimate frisbee across Boise, Meridian, Nampa, and the Treasure Valley.',
} as const;

export const playHero = {
  eyebrow: 'BSU Halftime Showcase · Get Involved',
  title: 'Play Ultimate Frisbee in Boise',
  lede:
    'Liked what you saw at halftime? Whether you are a Boise State student looking to join Mamu Zaldi or a Treasure Valley local trying ultimate for the very first time, there is a spot on the field for you.',
} as const;

export const mamuZaldi = {
  eyebrow: "Boise State Men's Club Ultimate",
  name: 'Mamu Zaldi',
  lede:
    "Boise State's men's club ultimate team! Come out to a practice, meet the squad, and see what college club ultimate is all about.",
  schedule: 'Tuesdays & Thursdays, 8:15 – 10:00 PM',
  location: 'Caven-Williams Sports Complex',
  infoHref: 'https://www.boisestate.edu/recreation/sports/clubsports/mensultimate/',
  discordHref: 'https://discord.gg/3mJpPu8k4S',
  image: {
    src: images.mamuZaldi,
    width: 362,
    height: 623,
    alt: 'A Boise State Mamu Zaldi player skying high for a catch in a white Mamu Zaldi jersey.',
    position: 'center 15%',
  },
} as const;

export interface PlayOpportunity {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  href: string;
  external: boolean;
  image?: {
    src: string;
    width: number;
    height: number;
    alt: string;
    position?: string;
  };
}

export const communityOpportunities: PlayOpportunity[] = [
  {
    id: 'city-league',
    eyebrow: 'All Skill Levels · Anyone Welcome',
    title: 'Boise City League (BUS)',
    body: 'Join local seasonal leagues through Boise Ultimate Scene. Anyone is welcome - whether you are brand new to throwing a disc or have played for years.',
    cta: 'Explore Boise Ultimate Scene',
    href: 'https://boiseultimatescene.com/',
    external: true,
    image: {
      src: images.aerialBus,
      width: 1280,
      height: 720,
      alt: 'Aerial view of Boise Ultimate Scene community players spelling out BUS on the field.',
    },
  },
  {
    id: 'pickup',
    eyebrow: 'Free & Welcoming · Community Hub',
    title: 'Local Pickup & Community Discord',
    body: 'Pickup games and most local ultimate opportunities are posted in the "Ultimate in the Treasure Valley" Discord. Anyone is welcome to come out to pickup - it is a great learning experience with nice, welcoming people.',
    cta: 'Join the "Ultimate in the Treasure Valley" Discord',
    href: 'https://discord.gg/3fftzfpkUT',
    external: true,
    image: {
      src: images.pickupAction,
      width: 1600,
      height: 1066,
      alt: 'Players leaping for a high catch during a sunny Boise local pickup ultimate game.',
      position: 'center 25%',
    },
  },
  {
    id: 'high-school',
    eyebrow: 'High School · Anyone Welcome',
    title: 'High School Ultimate',
    body: 'Find high school teams and leagues across the valley. There are homeschool teams and opportunities for students whose schools do not have a team yet, so anyone is welcome.',
    cta: 'View High School Ultimate Info',
    href: 'https://boiseultimatescene.com/youth-ultimate',
    external: true,
    image: {
      src: images.youthCoaching,
      width: 1280,
      height: 719,
      alt: 'High school ultimate players learning on the field with a coach.',
    },
  },
  {
    id: 'seven-devils',
    eyebrow: "Women's Club · Boise Ultimate",
    title: 'Seven Devils',
    body: "Boise's first and only women's club ultimate team! Built on inclusion, hype, positive player development, and a deep love for the sport.",
    cta: 'Learn About Seven Devils',
    href: '/partner-clubs/seven-devils/',
    external: false,
    image: {
      src: images.sevenDevilsRegionals,
      width: 881,
      height: 501,
      alt: "Seven Devils women's club ultimate team smiling together on the grass.",
    },
  },
  {
    id: 'sawtooth',
    eyebrow: "Higher-Skilled · Adult Men's Club",
    title: 'Sawtooth Ultimate',
    body: "Boise's competitive, higher-skilled adult men's club team competing across the Northwest Region in USA Ultimate club play.",
    cta: 'Explore Sawtooth Ultimate',
    href: '/partner-clubs/sawtooth-ultimate/',
    external: false,
    image: {
      src: images.rosterBoise,
      width: 1750,
      height: 1318,
      alt: 'Sawtooth Ultimate roster posing together on a Boise field with the foothills behind them.',
    },
  },
];

export const playFaq = [
  {
    q: 'Where can I play pickup ultimate frisbee in Boise?',
    a: 'Local pickup games across Boise, Meridian, and Nampa are coordinated in the "Ultimate in the Treasure Valley" Discord. Games are free, beginner-friendly, and open to anyone who wants to come out and play.',
  },
  {
    q: 'Are there beginner ultimate frisbee leagues in Boise or Meridian?',
    a: 'Yes - Boise Ultimate Scene (BUS) runs seasonal city leagues for all skill levels across the Boise and Treasure Valley area, welcoming first-time players and veterans alike.',
  },
  {
    q: 'How can high school or youth players get started in the Treasure Valley?',
    a: 'High school players across Boise, Meridian, Nampa, and Eagle can join school teams, homeschool teams, or combined squads even if their school does not currently have a team.',
  },
  {
    q: "Are there college, women's, and men's club ultimate teams in Boise?",
    a: "Yes! Boise State students can play with Mamu Zaldi at Caven-Williams Sports Complex, women's club players can connect with Seven Devils, and competitive men's club players can try out for Sawtooth Ultimate.",
  },
] as const;

export const localTournaments: PlayOpportunity[] = [
  {
    id: 'big-sky-brawl',
    eyebrow: 'Spring College Club · April 3–5 (Planned)',
    title: 'Big Sky Brawl',
    body: "An affordable, accessible early-season college club tournament in Meridian bringing together Open and Women's teams from across the NW and SW regions.",
    cta: 'Big Sky Brawl Details',
    href: '/big-sky-brawl/',
    external: false,
    image: {
      src: images.bigSkyBrawlAction,
      width: 1600,
      height: 1337,
      alt: 'Two women’s college players making a low layout play on a disc at Big Sky Brawl.',
      position: 'center 20%',
    },
  },
  {
    id: 'battle-of-idaho',
    eyebrow: 'Annual Fall Tournament · 3 Divisions',
    title: 'Battle of Idaho',
    body: "Idaho's largest ultimate frisbee tournament at Heroes Park in Meridian - Youth Open, Adult Mixed, and Adult Open divisions welcoming teams and free agents of all levels.",
    cta: 'Battle of Idaho Details',
    href: '/battle-of-idaho/',
    external: false,
    image: {
      src: images.battleOfIdahoAction,
      width: 1600,
      height: 1066,
      alt: 'Players lunging for a disc on the grass during fall play at Battle of Idaho.',
      position: 'left bottom',
    },
  },
];

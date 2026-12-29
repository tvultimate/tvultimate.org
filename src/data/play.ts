/**
 * `/play/` — QR-code "Get Involved" landing page for the BSU Women's Basketball
 * halftime mini-ultimate showcase. Spotlights Boise State's Mamu Zaldi first,
 * followed by all Treasure Valley community, youth, and club opportunities.
 */

import { images } from './org';

export const generalPlayHero = {
  eyebrow: 'Get Connected · Treasure Valley',
  title: 'Play Ultimate in the Treasure Valley',
  lede:
    'Whether you are brand new to throwing a disc or looking for competitive regional club play, there is a welcoming place to play ultimate frisbee across Boise and the Treasure Valley.',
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
  };
}

export const communityOpportunities: PlayOpportunity[] = [
  {
    id: 'city-league',
    eyebrow: 'All Skill Levels · Anyone Welcome',
    title: 'Boise City League (BUS)',
    body: 'Join local seasonal leagues through Boise Ultimate Scene. Anyone is welcome — whether you are brand new to throwing a disc or have played for years.',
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
    body: 'Pickup games and most local ultimate opportunities are posted in the Boise Ultimate Discord. Anyone is welcome to come out to pickup — it is a great learning experience with nice, welcoming people.',
    cta: 'Join the Pickup Discord',
    href: 'https://discord.gg/3fftzfpkUT',
    external: true,
  },
  {
    id: 'youth',
    eyebrow: 'High School & Youth · Anyone Welcome',
    title: 'High School & Youth Ultimate',
    body: 'Find youth leagues, clinics, and high school teams across the valley. There are homeschool teams and opportunities for students whose schools do not have a team yet, so anyone is welcome.',
    cta: 'View Youth Ultimate Info',
    href: 'https://boiseultimatescene.com/youth-ultimate',
    external: true,
    image: {
      src: images.youthCoaching,
      width: 1280,
      height: 719,
      alt: 'High school and youth ultimate players learning on the field with a coach.',
    },
  },
  {
    id: 'seven-devils',
    eyebrow: "Women's Club · No Cuts",
    title: 'Seven Devils',
    body: "Boise's women's club ultimate team! Inclusive, hype, and focused on player development — Seven Devils does not cut people, making it a welcoming step into club ultimate.",
    cta: 'Learn About Seven Devils',
    href: 'https://boiseultimatescene.com/seven-devils',
    external: true,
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

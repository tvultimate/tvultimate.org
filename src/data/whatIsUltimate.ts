/**
 * Copy and photo metadata for `/what-is-ultimate/`: an introduction to
 * ultimate frisbee and why people in Boise and the Treasure Valley love it.
 */

import { images } from './org';

export const whatHero = {
  eyebrow: 'New to the Sport? Start Here',
  title: 'What Is Ultimate Frisbee & Why Play It?',
  lede:
    'Fast, non-contact, coed, affordable, and built on one of the friendliest sports communities in Boise. Throwing a disc is easy, catching it is even easier, and there is a level for everyone.',
} as const;

export const basics = {
  eyebrow: 'Simple Rules, Fast Action',
  title: 'How the Game Works',
  intro:
    'Unlike sports with thick rulebooks, you can learn the basics of ultimate frisbee in five minutes. Two teams play on a grass field with an end zone at each end, moving the disc by passing it from teammate to teammate.',
  points: [
    'Easy to enter: throwing a disc is easy to pick up, and catching it is even easier.',
    'Simple movement: when you catch the disc, stop running and pivot while you look for an open teammate to pass to.',
    'How you score: catch the disc inside the opposing end zone for a point.',
    'Fast turnovers: any incomplete pass, out-of-bounds throw, or interception immediately gives possession to the other team, keeping the game moving nonstop.',
  ],
  image: {
    src: images.pickupAction,
    width: 1600,
    height: 1066,
    alt: 'Players leaping for a high catch during a sunny Boise ultimate frisbee game.',
  },
} as const;

export const whyPlayReasons = [
  {
    icon: 'users',
    title: 'Coed & Welcoming',
    body: 'Ultimate is famous for its mixed and coed play alongside open and women’s divisions. Everyone touches the disc, everyone contributes, and newcomers are welcomed from day one.',
  },
  {
    icon: 'shield',
    title: 'Safe & Non-Contact',
    body: 'Ultimate is a non-contact sport with no tackling or checking. It delivers real athleticism and competition while staying sustainable and safe for beginners and lifelong players.',
  },
  {
    icon: 'sparkle',
    title: 'Highlight-Friendly',
    body: 'Curving throws, full-extension diving catches, and big skies happen in every single game, even at casual weeknight pickup. Every player gets to make highlight plays.',
  },
  {
    icon: 'clock',
    title: 'Fast & Great Exercise',
    body: 'Constant sprinting, cutting, and defending make ultimate an incredible cardio workout that flies by because you are actually having fun instead of staring at a treadmill.',
  },
  {
    icon: 'disc',
    title: 'Super Cheap at Every Level',
    body: 'All you need to start is athletic shoes (or cleats) and water. Local pickup is free, city leagues are a fraction of the cost of most adult sports, and youth and club programs stay affordable.',
  },
  {
    icon: 'heart',
    title: 'Great Community & Easy to Meet People',
    body: 'Looking to meet friendly people in Boise? Ultimate has a social, supportive sideline culture where teammates hang out between games and welcome new faces every week.',
  },
  {
    icon: 'trophy',
    title: 'Self-Reffed: Teaches Conflict Resolution',
    body: 'Ultimate is self-officiated under Spirit of the Game. Instead of a "win at all costs" mindset, knowing how to stay calm, communicate fairly, and resolve calls actually helps your team play better and win.',
  },
] as const;

export const boiseLevels = {
  eyebrow: 'Levels for Everyone in Boise',
  title: 'Play as Casually or Competitively as You Want',
  lede:
    'Boise and the Treasure Valley have options at every step of the ladder, with plenty of ways to learn before you ever step into a tournament. Check out our Play Ultimate page to find the right fit.',
  photos: [
    {
      src: images.aerialBus,
      width: 1280,
      height: 720,
      caption: 'Beginner-friendly Boise city leagues & free pickup',
      alt: 'Aerial view of Boise Ultimate Scene players spelling out BUS on the field.',
      position: 'center center',
    },
    {
      src: images.youthCoaching,
      width: 1280,
      height: 719,
      caption: 'High school teams & welcoming places to learn',
      alt: 'High school ultimate players learning on the field with a coach.',
      position: 'center center',
    },
    {
      src: images.sevenDevilsRegionals,
      width: 881,
      height: 501,
      caption: 'Women’s & men’s regional club competition',
      alt: 'Seven Devils women’s club ultimate team smiling together on the field.',
      position: 'center center',
    },
    {
      src: images.battleOfIdahoAction,
      width: 1600,
      height: 1066,
      caption: 'Local tournaments right here in the Treasure Valley',
      alt: 'Players lunging for a disc during fall tournament play in Meridian.',
      position: 'left bottom',
    },
  ],
} as const;

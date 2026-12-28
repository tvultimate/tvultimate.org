/**
 * General Battle of Idaho overview & 2027 planning information.
 *
 * The archived 2026 event lives at `/battle-of-idaho-2026/` and continues to
 * read from `src/data/tournament.ts`. This module owns the evergreen Battle of
 * Idaho overview page at `/battle-of-idaho/`.
 */

import { tournament, amenities, freeAgentPolicy, fundraising, housing, directors } from './tournament';

export const battleOverview = {
  eyebrow: 'Annual Fall Tournament · Boise Area',
  title: 'Battle of Idaho',
  tagline: "Idaho's Largest Ultimate Frisbee Tournament",
  lede:
    'A three-division fall ultimate frisbee tournament hosted in the Boise area at Heroes Park in Meridian, Idaho. Built to grow the sport across the state, welcoming teams of all skill levels for a fun and competitive weekend on the field.',
  targetDates: 'First weekend in November 2027 (planned)',
  location: 'Heroes Park',
  city: 'Meridian, ID (Boise area)',
  address: '3064 W Malta Dr, Meridian, ID 83646',
  sponsors: tournament.sponsors,
} as const;

export const overviewStats = [
  { value: '12', unit: 'teams', label: 'Max per division' },
  { value: '3', unit: 'divisions', label: 'Youth, Mixed & Open' },
  { value: '1–2', unit: 'days', label: 'Open 1 day · Youth & Mixed 2 days' },
  { value: '$200', unit: 'early bird', label: '$250 standard per team' },
] as const;

export const overviewDivisions = [
  {
    name: 'Youth Open',
    duration: '2-day division',
    who: 'Players under 20. Open format with mixed rosters preferred.',
    summary:
      'Two full days of competitive youth ultimate designed to give high school and U20 squads plenty of meaningful games.',
  },
  {
    name: 'Adult Mixed',
    duration: '2-day division',
    who: 'All skill levels, any age.',
    summary:
      'Two days of spirited mixed competition across Saturday and Sunday with pool play seeding into bracket play.',
  },
  {
    name: 'Adult Open',
    duration: '1-day division',
    who: 'All ages, any gender composition.',
    summary:
      'Always a fast-paced, one-day tournament so open squads can compete hard and wrap up in a single day.',
  },
] as const;

export const overviewPricing = [
  { label: 'Early Bird Team', amount: '$200', note: 'per team' },
  { label: 'Standard Team', amount: '$250', note: 'per team' },
  { label: 'Adult Free Agents', amount: '$20', note: 'placed on a dedicated free agent team' },
  { label: 'Youth Free Agents', amount: '$15', note: 'placed on a dedicated youth team' },
] as const;

export const plan2027Note =
  'Planning is underway for 2027 at Heroes Park in Meridian, targeting the first weekend in November 2027 with the same three divisions (max 12 teams per division). Registration details and exact schedules will be announced here and in our Discord.';

export { amenities, freeAgentPolicy, fundraising, housing, directors };

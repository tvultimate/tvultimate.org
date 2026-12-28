/**
 * Big Sky Brawl — early-season college club tournament hosted in Meridian, ID.
 */

export const bigSkyBrawl = {
  eyebrow: 'Spring College Club Tournament · Boise Area',
  title: 'Big Sky Brawl',
  lede:
    'Big Sky Brawl is back! An early-season college club tournament offering an affordable, accessible way to face great competition from the NW and SW regions as teams put in the work to qualify for Spring Series events.',
  targetDates: 'April 3–5 (planned)',
  location: 'Heroes Park',
  city: 'Meridian, ID (Boise area)',
  address: '3064 W Malta Dr, Meridian, ID 83646',
  divisionsSummary: "Open & Women's · Same fields both days",
} as const;

export const bsbHighlights = [
  { value: 'Apr 3–5', unit: 'planned', label: 'Target weekend' },
  { value: '2', unit: 'divisions', label: "Open & Women's" },
  { value: 'NW & SW', unit: 'regions', label: 'Cross-regional competition' },
  { value: '1', unit: 'complex', label: 'Same fields both days' },
] as const;

export const bsbDetails = [
  {
    title: "Open & Women's Divisions",
    body: "We host both Open and Women's college divisions on the same fields both days so programs can travel together and support both squads all weekend.",
  },
  {
    title: 'Affordable & Accessible',
    body: 'Designed to give Northwest and Southwest college programs meaningful early-season matchups without the travel and bid-fee barrier of bigger coastal tournaments.',
  },
  {
    title: 'Sanctioning Status',
    body: 'Big Sky Brawl has traditionally been a USAU-sanctioned tournament. This year, there is a chance we run unsanctioned to keep costs lower and open the door for more teams to attend — final status will be confirmed with registered captains.',
  },
  {
    title: 'Saturday Evening Dinner',
    body: 'We plan to provide dinner following games on Saturday so teams can refuel and hang out after day one on the fields.',
  },
] as const;

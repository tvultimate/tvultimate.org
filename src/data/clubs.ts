/**
 * Partner club teams, and the Sawtooth Ultimate club team with its
 * 2025 season retrospective.
 */

export const partnerClubs = {
  headline: 'Partner Club Teams',
  intro:
    'Treasure Valley Ultimate provides professional infrastructure for teams so players and coaches can focus on competition and player growth.',
  cta: {
    title: 'Interested in partnering?',
    body: 'Are you organizing a club ultimate team in the Treasure Valley? Learn how to affiliate with our 501(c)(3) umbrella.',
  },
} as const;

export const sawtooth = {
  name: 'Sawtooth Ultimate',
  based: 'Boise, Idaho',
  tagline: "The peak of men's competitive frisbee in Idaho",
  intro:
    'Named after the Sawtooth mountain range, Sawtooth competes in the Big Sky Section and the Northwest Region. Our roster is a mix of veteran Treasure Valley players, professional athletes, and local coaches dedicated to elevating the sport in our community.',
  mission:
    'We strive for excellence on the field and regional impact off of it. As we climb the national rankings, we invite players to join our mission of high-level competition and community development.',
} as const;

export const sawtooth2026 = {
  eyebrow: '2026 Season (In Progress)',
  title: '2026 Season Snapshot',
  summary:
    'Building on 2025 with five regional tournaments, 32 on-field training sessions, and 33 players competing across the Northwest Region.',
  captains: ['Dan White', 'Julian Colins', 'Jason Burner', 'Emmett Poole'],
  stats: [
    { value: '14–13', label: '2026 USAU Record (Rank #89)' },
    { value: '5', label: 'Tournaments played' },
    { value: '32', label: 'On-field sessions (23 practices, 5 light, 3 scrims, 1 mini camp)' },
    { value: '33', label: 'Players who competed at tournaments' },
  ],
  tournaments: [
    { name: 'Eugene Summer Solstice', dates: 'June 27–28, 2026' },
    { name: 'Deseret Invitational', dates: 'July 11–12, 2026' },
    { name: 'Ski Town Classic', dates: 'August 15–16, 2026' },
    { name: 'Big Sky Sectionals', dates: 'September 12–13, 2026' },
    { name: 'Northwest Regionals', dates: 'September 26–27, 2026' },
  ],
} as const;

export const sevenDevils = {
  name: 'Seven Devils',
  tagline: "Boise's first and only women's club Ultimate team",
  intro:
    "Seven Devils is Boise's first and only women's club Ultimate team! We are proud to represent our area and are committed to building a team founded in inclusion, hype, positive player development and empowerment, and of course a deep love for the sport of Ultimate. Plus we have sick jerseys.",
  joinText:
    'If interested in joining in on a practice and/or taking part in the team, please reach out to us via email.',
  links: {
    store: 'https://teams.breakmark.com/group/collaborations/showcase/sevendevils',
    instagram: 'https://www.instagram.com/7devilsultimate/',
    facebook: 'https://www.facebook.com/sevendevilsultimate/',
  },
  stats: [
    { value: '9–11', label: '2026 USAU Record' },
    { value: '#52', label: '2026 National Rank (Women’s Club)' },
    { value: '2nd', label: 'Solstice & Sectionals finishes' },
    { value: 'NW', label: 'Northwest Regionals qualifier' },
  ],
} as const;

/** Headline numbers from the 2025 season. */
export const sawtoothStats = [
  { value: '8-8', label: 'Season record' },
  { value: '51', label: 'Players supported' },
  { value: '32', label: 'Practices held' },
  { value: '$1,200', label: 'Donated back to the community' },
] as const;

export interface ReportSection {
  id: string;
  title: string;
  summary: string;
  highlights: { label: string; value: string; note: string }[];
  details?: string[];
}

/** The 2025 year-in-review, grouped by its three narrative acts. */
export const sawtoothReport: ReportSection[] = [
  {
    id: 'competition',
    title: 'I. Sawtooth Competition',
    summary: 'From the first practice to the final point at Regionals, we pushed ourselves.',
    highlights: [
      { label: 'The Roster', value: '51', note: 'Players across the practice squad and roster' },
      { label: 'The Next Gen', value: '8', note: 'Rookies welcomed to the tournament scene' },
      { label: 'The Gap', value: '22 yrs', note: 'Age gap between oldest and youngest scorers' },
      { label: 'The Work', value: '32', note: 'Practices held through the 2025 season' },
      { label: 'The Record', value: '8-8', note: 'Final season record' },
    ],
    details: [
      'Eugene Summer Solstice (3-3): opened the season with a statement, breaking the reigning national champion and #1 ranked Rhino Slam to go up to start the game.',
      'SFI (4-2): a deep run into the bracket, battling into quarters and securing a 5th place finish.',
      'Regionals (1-3): a tough, injury-laden weekend to close the year, but we fought until the last cap.',
    ],
  },
  {
    id: 'community',
    title: 'II. The Local Community',
    summary:
      'Sawtooth is more than a tournament roster; we believe in supporting the community in the Treasure Valley.',
    highlights: [
      { label: 'League', value: '6', note: 'League teams captained by Sawtooth players' },
      { label: 'Youth', value: '5', note: 'High school teams coached by our players' },
      { label: 'Pickup', value: '50+', note: 'Pickup games facilitated year-round' },
    ],
    details: [
      'Sawtooth players captained 6 league teams in 2025, representing 37.5% of all local teams.',
      'Brawl Support: coordinated with Brawl TD to make sure the tournament had what it needed, providing additional matchups and staffing the medical tent.',
      'Film: used our team drone to capture professional-grade shots of local leagues, teams, and community games, including a full tournament recording for our local women’s team and film for a college team.',
    ],
  },
  {
    id: 'bottom-line',
    title: 'III. The Bottom Line',
    summary: 'We believe in investing in the future of the sport.',
    highlights: [{ label: 'Giving Back', value: '$1,200', note: 'Donated to local teams and organizations' }],
    details: [
      'Because of your support, Sawtooth donated over $1,200 to local ultimate teams and organizations in 2025.',
      '2025 was about more than the 8-8 record - the 32 practices, the 8 rookies finding their stride, and the $1,200 put back into the community we love.',
      'Huge thanks to the 51 players who put in the work. Excited to see how 2026 builds on 2025.',
    ],
  },
];
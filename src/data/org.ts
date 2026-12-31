/**
 * Organisation-wide facts: identity, contact points, and the external
 * destinations that appear throughout the site. Anything referenced from
 * more than one page lives here so a URL is only ever written once.
 */

export const org = {
  name: 'Treasure Valley Ultimate',
  legalName: 'Treasure Valley Ultimate Inc.',
  tagline: 'Growing Ultimate Frisbee in the Treasure Valley',
  /** Hero headline, split so the emphasised phrase can be styled. */
  headline: {
    lead: 'Growing Ultimate Frisbee',
    accent: 'in the Treasure Valley',
  },
  description:
    'Supporting competitive club teams, youth development, and community athletic competition across Idaho.',
  status: '501(c)(3) non-profit',
  domain: 'tvultimate.org',
} as const;

/**
 * Brand and editorial assets, recovered from the archived previous site.
 *
 * Provenance for every file - which page it came from, what it depicts, and
 * where it is contextually accurate - is recorded in `public/img/manifest.json`.
 *
 * Check `contexts` before placing an image, and do not rely on the filename:
 * `action` and `rosterBoise` are Sawtooth club-team photos, while `boiTeam` is
 * a Battle of Idaho team. They were all recovered from pages that captioned
 * them generically or not at all, so the old attribution was guesswork. The
 * corrections are recorded in `public/img/manifest.json`.
 */
export const images = {
  /** Organisation mark. Safe anywhere. */
  logo: '/img/logo-tvu.png',
  logoSmall: '/img/logo-tvu-200.png',

  /**
   * Sawtooth Ultimate logo. Not a URL: the sprite at `/img/sawtooth-logo.svg`
   * holds the geometry once and exposes two symbols, `#logo` and
   * `#logo-and-wordmark`. Reach for the `SawtoothLogo` component, which picks a
   * version by name and lets the fill follow `--sawtooth-logo-fg` /
   * `currentColor`. The recovered PNGs it replaced were luminance-to-alpha
   * knockouts, so they could only ever be used on dark grounds.
   */
  sawtoothLogoSprite: '/img/sawtooth-logo.svg',

  /** Boise cityscape beneath a hand and mountain, in line art. */
  boiseLandscape: '/img/boise-landscape-mark.png',

  /** Boise skyline silhouette, inverted in CSS for the dark footer. */
  skyline: '/img/boise-skyline.png',
  /**
   * Boise cityscape line art, background knocked out to alpha, for the
   * full-width band screened across the foot of the footer.
   */
  cityscape: '/img/cityscape-band.png',

  /** Battle of Idaho sponsors. */
  sponsorErth: '/img/logo-erth-beverage-co.png',
  sponsorStevenson: '/img/logo-stevenson-real-estate.png',
  sponsorGoldsteins: '/img/logo-goldsteins-bagels.png',
  /**
   * ICCU sponsor mark, converted from the studio's Illustrator EPS to SVG by
   * `scripts/build-iccu-logo.py`. Vector rather than a raster export, so it
   * stays sharp at any size the sponsor wall gives it.
   */
  sponsorIccu: '/img/logo-iccu.svg',

    /**
     * Beeline Sprinkler Repair. Cropped PNG with an alpha channel, at twice the
     * rendered height so the wall shows it sharply on a high-DPI screen.
     */
  sponsorBeeline: '/img/logo-beeline-sprinkler-repair.png',

  /**
   * Altitude Physical Therapy. Supplied as vector artwork with a white
   * wordmark, recoloured to the mark's own navy (#2A357A) so it sits on the
   * same bright plate as every other sponsor.
   */
  sponsorAltitude: '/img/logo-altitude-pt.svg',

  /**
   * Aerial field map of Heroes Park, supplied by the tournament director for
   * the 2026 player packet. Shows field numbering, Tournament Central, the
   * medical tent, AEDs, restrooms, food truck, water stations, and parking.
   */
  fieldMap: '/img/heroes-park-field-map.jpg',

  /** A Battle of Idaho team on grass. Tournament context, not Sawtooth. */
  boiTeam: '/img/team-roster.jpg',
  /** Sawtooth roster with the Boise foothills behind. Club-team context. */
  rosterBoise: '/img/team-roster-boise.jpg',
  /** Players in numbered jerseys in a huddle. Club-team context. */
  huddle: '/img/team-huddle.jpg',
  /** A Sawtooth player diving for a disc. Club-team context, NOT tournament. */
  action: '/img/action-lay.jpg',
  /** Same dive, published on the team-dues page. */
  actionDues: '/img/action-lay-team-dues.jpg',

  /** Overhead aerial of a circle of players. Media-services context. */
  aerialCircle: '/img/aerial-circle.jpg',
  /**
   * Aerial of a group spelling letters on turf. Adult players, not a youth
   * programme - it was recovered under a youth filename and mislabelled as
   * such. Media-services context only.
   */
  aerialBus: '/img/aerial-bus.jpg',
  /** Wide aerial of a crowd in team colours. Media-services context. */
  aerialTournament: '/img/aerial-tournament.jpg',

  /** Youth players and coaches in a huddle. Youth-programme context. */
  youthHuddle: '/img/youth-team-huddle.jpg',
  /** A youth player taking instruction from teammates. Clinic context. */
  youthCoaching: '/img/youth-coaching.jpg',

  /** Seven Devils 2026 club photos, logo, and Donor Spotlight. */
  logoSevenDevils: '/img/logo-seven-devils.png',
  sevenDevilsRegionals: '/img/seven-devils-regionals-2026.jpg',
  sevenDevilsRoster: '/img/seven-devils-roster-2026.jpg',
  sevenDevilsSectionals: '/img/seven-devils-sectionals-2026.jpg',
  sevenDevilsSkitown: '/img/seven-devils-skitown-2026.jpg',
  sevenDevilsSolstice: '/img/seven-devils-solstice-2026.jpg',
  donorAndrewStevenson: '/img/donor-spotlight-andrew-stevenson.jpg',
  donorAndrewPortrait: '/img/andrew-stevenson-headshot.webp',
  donorStevensonLogo: '/img/logo-stevenson-real-estate-wide.png',
  mamuZaldi: '/img/mamu-zaldi-sky.jpg',
  pickupAction: '/img/boise-pickup-action.jpg',
  bigSkyBrawlAction: '/img/big-sky-brawl-action.jpg',
  battleOfIdahoAction: '/img/battle-of-idaho-action.jpg',
} as const;

export const contact = {
  general: { label: 'General inquiries', email: 'help@tvultimate.org' },
  admin: { label: 'Media & operations', email: 'admin@tvultimate.org' },
  youth: { label: 'Youth programs', email: 'youth@tvultimate.org' },
  battle: { label: 'Battle of Idaho', email: 'battleofidaho@tvultimate.org' },
  sevenDevils: {
    slug: 'sevenDevils',
    name: 'Seven Devils Team Fund',
    blurb:
      "Support Boise's women's club ultimate team as they compete across the Northwest Region. Contributions help offset tournament bids, regional travel, and inclusive player development.",
    href: 'https://www.zeffy.com/en-US/donation-form/support-womens-ultimate-frisbee',
    page: '/partner-clubs/seven-devils/#donate',
  },
  sawtooth: { label: 'Sawtooth Ultimate', email: 'captains@sawtoothultimate.com' },
  sevenDevils: { label: 'Seven Devils', email: 'sevendevilsultimate@gmail.com' },
} as const;

export const links = {
  discord: 'https://discord.gg/bhBhYUZ82D',
  youtube: 'https://www.youtube.com/@tv-ultimate',
  youtubeFilm: 'https://www.youtube.com/embed/47sKaHp_PuY',
  sawtoothTryout: 'https://tooth.s.gy/tryout',
  /**
   * Battle of Idaho registration. Teams and free agents use the same form:
   * Ulticentral asks which of the two a visitor is when they arrive.
   */
  battleRegistration:
    'https://ultimatecentral.com/en_us/e/2026-battle-of-idaho/register?new=1',
  /**
   * The living game schedule, maintained as a Google Sheet so the tournament
   * director can update it without a site deploy. It is not final until the
   * Wednesday before the tournament, once team registration closes.
   */
  battleSchedule:
    'https://docs.google.com/spreadsheets/d/1TtXGAUF_-lvo8GHItHB3lEI-Itm6_WgANRiM9hBAabw/edit?gid=29841961#gid=29841961',
  /**
   * The living player packet, maintained as a Google Doc so the tournament
   * director can update it without a site deploy. The site's tournament page
   * links here; the older on-site packet page is unlisted.
   */
  playerHandbook:
    'https://docs.google.com/document/d/1zv5i6J52WtBqtTKxaavoATaKbedJOy8a5SBVwAYoVkQ/edit?tab=t.0',
  maps: 'https://maps.google.com/?q=Heroes+Park+Meridian+Idaho',
  stevensonRealEstate: 'https://stevensonrealestateboise.com/',
} as const;

/**
 * Files we publish for readers to take away, rather than destinations they are
 * sent to. Held here so a path is written once and cannot drift from the copy
 * that describes it; the bytes live in `public/documents/`.
 */
export const documents = {
  /**
   * The printed player packet handed to captains and published on the
   * tournament site. Kept as a PDF so the version a player downloaded on
   * Friday is the same document the tournament staff are working from.
   */
  battlePlayerPacket: {
    label: 'Battle of Idaho 2026 Player Packet PDF',
    file: '/documents/battle-of-idaho-2026-player-packet.pdf',
    detail: '5 pages · PDF',
  },
  clubPartnershipAgreement: {
    label: 'Club Partnership Agreement PDF',
    file: '/documents/club-partnership-agreement.pdf',
    detail: '3 pages · PDF',
  },
  /*
    The food vendors' own menus, handed out at the truck and published here so
    a team can plan before they arrive. No page counts: each is a single side.
  */
  pizzaPiouMenu: {
    label: 'Pizza Piou menu',
    file: '/documents/pizza-piou-menu.png',
    detail: 'PNG',
  },
  gyroShackMenu: {
    label: 'Gyro Shack menu',
    file: '/documents/gyro-shack-menu.pdf',
    detail: 'PDF',
  },
  nannersMenu: {
    label: 'Nanners menu',
    file: '/documents/nanners-menu.png',
    detail: 'PNG',
  },
} as const;

/**
 * Donation destinations. `page` is where the fund is described in full and
 * `href` is the canonical Zeffy donation form URL.
 */
export const funds = {
  general: {
    slug: 'general',
    name: 'General Operating & Community Fund',
    blurb:
      'Contributions to our General Fund provide shared field equipment (cones, scoreboards, medical kits), clinic supplies, community showcase events, and essential non-profit operating support.',
    href: 'https://www.zeffy.com/en-US/donation-form/treasure-valley-ultimate-donation-2',
    page: '/donations-and-dues/general-donation/',
  },
  youth: {
    slug: 'youth',
    name: 'U-20 Youth Development Fund',
    blurb:
      '100% of youth donations are restricted to provide need-based player scholarships, tournament travel subsidies, free introductory clinics, and school equipment starter kits for middle and high school players across the valley.',
    href: 'https://www.zeffy.com/en-US/donation-form/youth-donation',
    page: '/donations-and-dues/youth-donations/',
  },
  sevenDevils: {
    slug: 'sevenDevils',
    name: 'Seven Devils Team Fund',
    blurb:
      "Support Boise's women's club ultimate team as they compete across the Northwest Region. Contributions help offset tournament bids, regional travel, and inclusive player development.",
    href: 'https://www.zeffy.com/en-US/donation-form/support-womens-ultimate-frisbee',
    page: '/partner-clubs/seven-devils/#donate',
  },
  sawtooth: {
    slug: 'sawtooth',
    name: 'Sawtooth Ultimate Team Fund',
    blurb:
      'Support Sawtooth as they represent the Treasure Valley at regional and national USA Ultimate tournaments. Fan and supporter contributions directly offset team bid fees, practice facilities, and travel costs.',
    href: 'https://www.zeffy.com/en-US/donation-form/sawtooth-donation',
    page: '/donations-and-dues/sawtooth-donations/',
  },
  sponsorship: {
    slug: 'sponsorship',
    name: 'Battle of Idaho Sponsorship',
    blurb:
      'Underwrites tournament operations so entry fees stay low and the event stays open to every team in the region.',
    href: 'https://www.zeffy.com/en-US/donation-form/battle-of-idaho-sponsorship',
    page: '/battle-of-idaho/battle-of-idaho-sponsorship/',
  },
  dues: {
    slug: 'dues',
    name: 'Team Dues',
    blurb: 'Annual club dues for partner teams under the Treasure Valley Ultimate umbrella.',
    href: 'https://www.zeffy.com/en-US/donation-form/treasure-valley-ultimate-donation',
    page: '/donations-and-dues/team-dues/',
  },
} as const;

export type Fund = (typeof funds)[keyof typeof funds];

/** Presentation order for fund cards. */
export const fundOrder = ['general', 'youth', 'sevenDevils', 'sawtooth', 'sponsorship', 'dues'] as const;

/**
 * The Zeffy form slug for a fund, extracted from its canonical donation URL.
 *
 * Zeffy is addressed by this slug in both the embed endpoint and the hosted
 * page, so deriving it keeps one source of truth: a fund's `href` is written
 * once and everything else follows. Deriving rather than storing a second copy
 * is what stops the embedded form and the outbound link from drifting apart -
 * they once did, when an internal slug was passed here by mistake.
 */
export const zeffySlug = (href: string): string =>
  new URL(href).pathname.replace(/^\/(?:[a-z]{2}-[A-Z]{2}\/)?donation-form\//, '');
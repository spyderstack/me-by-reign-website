// ─── Holiday Takeover ────────────────────────────────────────────────────────
//
// Temporary holiday home page. While `enabled` is true:
//   • The home page hero (Reign's photo) is swapped for the holiday hero
//   • /catalog/holiday lists every product below
//   • A "Holiday" pill appears in the catalog filter bar
//
// After the holidays, set `enabled: false`. The original hero comes back,
// and /catalog/holiday redirects to /catalog so old links still work.

/** Hero designs. Preview them with the switcher in the corner of `npm run dev`. */
export const HOLIDAY_DESIGNS = [
  { id: 'noir', name: 'Noir Glow', blurb: 'Black with a red glow, staggered product grid' },
  { id: 'peppermint', name: 'Peppermint', blurb: 'Crimson, centered, tilted gift-tag cards' },
  { id: 'spotlight', name: 'Spotlight', blurb: 'Full-bleed gift box photo, like the original hero' },
  { id: 'evergreen', name: 'Evergreen', blurb: 'Green and gold, rotating product showcase' },
] as const

export type HolidayDesign = (typeof HOLIDAY_DESIGNS)[number]['id']

export const holidayConfig = {
  enabled: true,

  /** The design the live site shows */
  design: 'noir' as HolidayDesign,

  /** Where the "Shop" button sends people */
  shopHref: '/catalog/holiday',

  /** Catalog filter-bar pill */
  slug: 'holiday',
  label: 'Holiday',

  title: 'The Holiday Collection',
  eyebrow: 'Limited Holiday Edition',
  description:
    'Peppermint LICK ME favorites and candle gift boxes, handmade in small batches and ready to gift.',

  /**
   * Shopify product handles, in display order.
   * The FIRST FOUR are shown in the home page hero, so keep their photos distinct.
   */
  productHandles: [
    'the-holiday-box',
    'lick-me-holiday-bag',
    'lick-me-candle-peppermint',
    'lick-me-body-butter-peppermint',
    'lick-me-sugar-scrub',
    'lick-me-peppermint-shower-gel',
    'lick-me-lib-balm-peppermint',
    'lick-me-candle-peppermint-1',
  ],
} as const

export const HOLIDAY_HERO_COUNT = 4

// ─── Holiday Takeover ────────────────────────────────────────────────────────
//
// Temporary holiday home page. While `enabled` is true:
//   • The home page hero (Reign's photo) is swapped for the holiday hero
//   • /catalog/holiday lists every product below
//   • A "Holiday" pill appears in the catalog filter bar
//
// After the holidays, set `enabled: false`. The original hero comes back,
// and /catalog/holiday redirects to /catalog so old links still work.

export const holidayConfig = {
  enabled: false,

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
   * The FIRST one's photo fills the home page hero; the next three appear as thumbnails
   * beside it, so keep those four photos distinct.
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

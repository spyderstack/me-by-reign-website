import type { CSSProperties } from 'react'
import { NormalizedProduct } from '@/lib/shopify/types'

/** Every holiday hero design receives the same featured products */
export interface HolidayDesignProps {
  products: NormalizedProduct[]
}

export const serif: CSSProperties = { fontFamily: "'Playfair Display', serif" }
export const sans: CSSProperties = { fontFamily: "'Montserrat', sans-serif" }

/** Clears the fixed navbar (and the seasonal banner, when it's showing) */
export const belowNavbar = 'calc(var(--banner-height, 0px) + 120px)'

/** Covers a product image when the product is out of stock */
export function SoldOutOverlay() {
  return (
    <div className="absolute inset-0 bg-white/50 flex items-center justify-center">
      <span
        className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-700 bg-white/90 px-3 py-1.5"
        style={sans}
      >
        Sold Out
      </span>
    </div>
  )
}

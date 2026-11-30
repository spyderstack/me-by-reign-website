'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight } from '@phosphor-icons/react'
import { HolidayDesignProps } from './shared'
import { holidayConfig } from '@/lib/holiday'

// Decorative gold sparkles scattered behind the content
const SPARKLES = [
  { top: '16%', left: '6%', size: 10, delay: 0 },
  { top: '72%', left: '4%', size: 8, delay: 1.2 },
  { top: '34%', left: '46%', size: 7, delay: 0.6 },
  { top: '84%', left: '38%', size: 11, delay: 2.1 },
  { top: '12%', left: '62%', size: 9, delay: 1.6 },
  { top: '22%', left: '94%', size: 12, delay: 0.3 },
  { top: '58%', left: '97%', size: 8, delay: 2.6 },
  { top: '92%', left: '78%', size: 10, delay: 0.9 },
]

export function NoirHero({ products }: HolidayDesignProps) {
  const reduceMotion = useReducedMotion()

  return (
    <section
      className="relative min-h-screen bg-[#0d0b0b] overflow-hidden flex items-center"
      id="holiday-hero"
    >
      {/* Background: peppermint-red and gold glows + sparkles */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-[20%] -right-[15%] w-[90vw] h-[90vw] max-w-[1000px] max-h-[1000px] rounded-full bg-[#B3122E]/25 blur-[140px]" />
        <div className="absolute -bottom-[30%] -left-[20%] w-[70vw] h-[70vw] max-w-[800px] max-h-[800px] rounded-full bg-[#C5A059]/10 blur-[140px]" />
        {SPARKLES.map((s, i) => (
          <motion.span
            key={i}
            className="absolute text-[#C5A059] leading-none select-none"
            style={{ top: s.top, left: s.left, fontSize: s.size }}
            initial={{ opacity: 0.35 }}
            animate={reduceMotion ? undefined : { opacity: [0.15, 0.8, 0.15] }}
            transition={{ duration: 3.2, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
          >
            ✦
          </motion.span>
        ))}
      </div>

      <div
        className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_400px] xl:grid-cols-[minmax(0,1fr)_480px] gap-14 lg:gap-12 xl:gap-20 items-center"
        style={{ paddingTop: 'calc(var(--banner-height, 0px) + 120px)', paddingBottom: '5rem' }}
      >
        {/* ── Copy + CTA ── */}
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-4 mb-6 md:mb-8"
          >
            <span className="w-10 h-px bg-[#C5A059]" />
            <span
              className="text-[#C5A059] text-[10px] sm:text-[11px] uppercase tracking-[0.4em] font-bold"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {holidayConfig.title}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-white leading-none mb-6 md:mb-8"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            <span className="block text-4xl sm:text-5xl xl:text-6xl">Unwrap</span>
            <span className="flex items-baseline gap-2 sm:gap-3 mt-1 whitespace-nowrap">
              <span className="text-[72px] sm:text-[104px] lg:text-[96px] xl:text-[128px] italic font-light leading-[0.95]">ME</span>
              <span className="text-2xl sm:text-4xl lg:text-3xl xl:text-5xl italic font-light">...byREIGN</span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed font-light max-w-md mb-8 md:mb-12"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            {holidayConfig.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6"
          >
            <Link
              href={holidayConfig.shopHref}
              className="group flex items-center justify-center gap-3 bg-[#C5A059] text-white px-10 py-5 uppercase tracking-widest text-xs font-semibold transition-all duration-300 hover:bg-white hover:text-black"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
              id="holiday-hero-shop-btn"
            >
              Shop Holiday
              <ArrowRight
                size={18}
                weight="regular"
                className="group-hover:translate-x-1 transition-transform duration-200"
              />
            </Link>
            <Link
              href="/catalog"
              className="flex items-center justify-center gap-3 border border-white/70 text-white px-10 py-5 uppercase tracking-widest text-xs font-semibold transition-all duration-300 hover:bg-white hover:text-black"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
              id="holiday-hero-shop-all-btn"
            >
              Shop All
            </Link>
          </motion.div>
        </div>

        {/* ── Featured holiday products ── */}
        <div className="grid grid-cols-2 gap-x-4 sm:gap-x-6 gap-y-8 lg:pb-10">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 + index * 0.12 }}
            >
              {/* Second column sits lower for an editorial, staggered layout */}
              <div className={index % 2 === 1 ? 'lg:translate-y-10' : ''}>
                <Link href={`/products/${product.handle}`} className="group block">
                  <div className="relative aspect-square overflow-hidden bg-[#faf9f6] ring-1 ring-white/10">
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 50vw, 240px"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                      loading="eager"
                      fetchPriority={index < 2 ? 'high' : 'auto'}
                    />
                    {!product.available && (
                      <div className="absolute inset-0 bg-white/50 flex items-center justify-center">
                        <span
                          className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-700 bg-white/90 px-3 py-1.5"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          Sold Out
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="mt-3 flex flex-col gap-1">
                    <p
                      className="text-white text-sm sm:text-base leading-snug group-hover:text-[#C5A059] transition-colors duration-200"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {product.name}
                    </p>
                    <span
                      className="text-[#C5A059] text-xs font-semibold tracking-wide"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {product.price}
                    </span>
                  </div>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom gold divider */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C5A059]/60 to-transparent z-10" />
    </section>
  )
}

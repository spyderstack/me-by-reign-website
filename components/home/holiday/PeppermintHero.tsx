'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'motion/react'
import { ArrowRight } from '@phosphor-icons/react'
import { holidayConfig } from '@/lib/holiday'
import { HolidayDesignProps, SoldOutOverlay, belowNavbar, sans, serif } from './shared'

// Alternating tilts make the product cards look like hand-placed gift tags
const TILTS = ['-rotate-2', 'rotate-[1.5deg]', '-rotate-1', 'rotate-2']

const CANDY_STRIPE = 'repeating-linear-gradient(-45deg, #ffffff 0 14px, #C8102E 14px 28px)'

// Two offset dot layers read as scattered snow rather than a grid
const SNOW = {
  backgroundImage:
    'radial-gradient(rgba(255,255,255,0.18) 1px, transparent 1.6px), radial-gradient(rgba(255,255,255,0.1) 1.5px, transparent 2.2px)',
  backgroundSize: '38px 38px, 91px 91px',
  backgroundPosition: '0 0, 23px 41px',
}

export function PeppermintHero({ products }: HolidayDesignProps) {
  return (
    <section
      id="holiday-hero"
      className="relative min-h-screen overflow-hidden flex flex-col"
      style={{ background: 'radial-gradient(ellipse at 50% 0%, #B3122E 0%, #8A0F22 45%, #4D0813 100%)' }}
    >
      <div aria-hidden className="absolute inset-0 pointer-events-none" style={SNOW} />

      <div
        className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-6 sm:px-12 flex flex-col items-center text-center"
        style={{ paddingTop: belowNavbar, paddingBottom: '5rem' }}
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-white/80 text-[10px] sm:text-[11px] uppercase tracking-[0.45em] font-bold mb-6"
          style={sans}
        >
          ✦ {holidayConfig.title} ✦
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="text-white leading-[1.05] mb-6"
          style={serif}
        >
          <span className="block text-3xl sm:text-5xl lg:text-6xl">A Little Peppermint,</span>
          <span className="block text-5xl sm:text-7xl lg:text-8xl italic font-light mt-2">A Lot of ME</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-white/85 text-sm sm:text-base md:text-lg font-light leading-relaxed max-w-xl mb-10"
          style={sans}
        >
          {holidayConfig.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
        >
          <Link
            href={holidayConfig.shopHref}
            className="group flex items-center justify-center gap-3 bg-white text-[#8A0F22] px-10 py-5 uppercase tracking-widest text-xs font-bold transition-all duration-300 hover:bg-[#C5A059] hover:text-white"
            style={sans}
            id="holiday-hero-shop-btn"
          >
            Shop Holiday
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
          <Link
            href="/catalog"
            className="flex items-center justify-center border border-white/70 text-white px-10 py-5 uppercase tracking-widest text-xs font-semibold transition-all duration-300 hover:bg-white hover:text-[#8A0F22]"
            style={sans}
            id="holiday-hero-shop-all-btn"
          >
            Shop All
          </Link>
        </motion.div>

        {/* Gift-tag product cards */}
        <div className="mt-14 md:mt-16 w-full grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 + index * 0.1 }}
            >
              <Link
                href={`/products/${product.handle}`}
                className={`group block bg-white p-2.5 sm:p-3 pb-4 text-left shadow-[0_24px_40px_-16px_rgba(0,0,0,0.6)] transition-all duration-300 hover:rotate-0 hover:-translate-y-1 ${TILTS[index % TILTS.length]}`}
              >
                <div className="relative aspect-square overflow-hidden bg-[#faf9f6]">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    sizes="(max-width: 768px) 50vw, 260px"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="eager"
                  />
                  {!product.available && <SoldOutOverlay />}
                </div>
                <p className="mt-3 text-[#2a0a10] text-sm leading-snug line-clamp-2" style={serif}>
                  {product.name}
                </p>
                <p className="mt-1 text-[#B3122E] text-xs font-semibold" style={sans}>
                  {product.price}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Candy-cane stripe along the bottom edge */}
      <div aria-hidden className="relative z-10 h-3 w-full shrink-0" style={{ backgroundImage: CANDY_STRIPE }} />
    </section>
  )
}

'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight } from '@phosphor-icons/react'
import { holidayConfig } from '@/lib/holiday'
import { HolidayDesignProps, SoldOutOverlay, belowNavbar, sans, serif } from './shared'

const ROTATE_EVERY_MS = 4500

const SPARKLES = [
  { top: '18%', left: '5%', size: 9 },
  { top: '80%', left: '8%', size: 11 },
  { top: '30%', left: '52%', size: 7 },
  { top: '88%', left: '46%', size: 9 },
  { top: '15%', left: '90%', size: 10 },
  { top: '70%', left: '96%', size: 8 },
]

export function EvergreenHero({ products }: HolidayDesignProps) {
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  // Auto-advance the showcase; pauses on hover and for reduced-motion users
  useEffect(() => {
    if (reduceMotion || paused || products.length < 2) return
    const id = setInterval(() => setActive((i) => (i + 1) % products.length), ROTATE_EVERY_MS)
    return () => clearInterval(id)
  }, [reduceMotion, paused, products.length])

  const current = products[active]

  return (
    <section
      id="holiday-hero"
      className="relative min-h-screen overflow-hidden flex items-center"
      style={{ background: 'radial-gradient(ellipse at 72% 45%, #1F4D3A 0%, #12301F 45%, #0A1D14 100%)' }}
    >
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        {SPARKLES.map((s, i) => (
          <span
            key={i}
            className="absolute text-[#C5A059]/50 leading-none select-none"
            style={{ top: s.top, left: s.left, fontSize: s.size }}
          >
            ✦
          </span>
        ))}
      </div>

      <div
        className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_400px] xl:grid-cols-[minmax(0,1fr)_460px] gap-14 lg:gap-16 items-center"
        style={{ paddingTop: belowNavbar, paddingBottom: '5rem' }}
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
            <span className="text-[#C5A059] text-[10px] sm:text-[11px] uppercase tracking-[0.4em] font-bold" style={sans}>
              {holidayConfig.title}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-[#F5EFE3] leading-none mb-6 md:mb-8"
            style={serif}
          >
            <span className="block text-4xl sm:text-5xl xl:text-6xl">Gifts Made</span>
            <span className="block mt-2 text-[56px] sm:text-[80px] lg:text-[76px] xl:text-[96px] italic font-light leading-[1.05] whitespace-nowrap">
              Just for <span className="text-[#C5A059]">YOU</span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-[#F5EFE3]/75 text-sm sm:text-base md:text-lg leading-relaxed font-light max-w-md mb-8 md:mb-12"
            style={sans}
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
              className="group flex items-center justify-center gap-3 bg-[#C5A059] text-[#0A1D14] px-10 py-5 uppercase tracking-widest text-xs font-bold transition-all duration-300 hover:bg-[#F5EFE3]"
              style={sans}
              id="holiday-hero-shop-btn"
            >
              Shop Holiday
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
            <Link
              href="/catalog"
              className="flex items-center justify-center border border-[#C5A059]/70 text-[#F5EFE3] px-10 py-5 uppercase tracking-widest text-xs font-semibold transition-all duration-300 hover:bg-[#C5A059] hover:text-[#0A1D14]"
              style={sans}
              id="holiday-hero-shop-all-btn"
            >
              Shop All
            </Link>
          </motion.div>
        </div>

        {/* ── Rotating product showcase ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="w-full max-w-md mx-auto lg:max-w-none"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="relative aspect-square overflow-hidden bg-[#faf9f6] ring-1 ring-[#C5A059]/50 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)]">
            {/* All images stay mounted so switching never waits on a download */}
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                className={`absolute inset-0 ${index === active ? '' : 'pointer-events-none'}`}
                initial={false}
                animate={{ opacity: index === active ? 1 : 0, scale: index === active ? 1 : 1.04 }}
                transition={{ duration: reduceMotion ? 0 : 0.8, ease: 'easeOut' }}
                aria-hidden={index !== active}
              >
                <Link href={`/products/${product.handle}`} tabIndex={index === active ? 0 : -1} className="block w-full h-full">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 90vw, 460px"
                    className="object-cover object-center"
                    loading="eager"
                    fetchPriority={index === 0 ? 'high' : 'auto'}
                  />
                  {!product.available && <SoldOutOverlay />}
                </Link>
              </motion.div>
            ))}
            <span
              className="absolute top-4 left-4 bg-[#0A1D14]/85 text-[#C5A059] text-[10px] tracking-[0.3em] font-bold px-3 py-1.5 pointer-events-none"
              style={sans}
            >
              {String(active + 1).padStart(2, '0')} / {String(products.length).padStart(2, '0')}
            </span>
          </div>

          {/* Caption for the product on show */}
          <Link
            href={`/products/${current.handle}`}
            className="group mt-5 flex items-start justify-between gap-4"
            aria-live="polite"
          >
            <span>
              <span className="block text-[#F5EFE3] text-lg leading-snug group-hover:text-[#C5A059] transition-colors" style={serif}>
                {current.name}
              </span>
              <span className="block text-[#C5A059] text-sm font-semibold mt-1" style={sans}>
                {current.price}
              </span>
            </span>
            <ArrowRight size={20} className="text-[#C5A059] mt-1 shrink-0 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>

          {/* Thumbnails double as controls */}
          {products.length > 1 && (
            <div className="mt-5 grid grid-cols-4 gap-3">
              {products.map((product, index) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-label={`Show ${product.name}`}
                  aria-current={index === active}
                  className={`relative aspect-square overflow-hidden bg-[#faf9f6] transition-all duration-300 ${
                    index === active ? 'ring-2 ring-[#C5A059] opacity-100' : 'ring-1 ring-white/15 opacity-50 hover:opacity-90'
                  }`}
                >
                  <Image src={product.image} alt="" fill sizes="100px" className="object-cover object-center" />
                </button>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C5A059]/60 to-transparent z-10" />
    </section>
  )
}

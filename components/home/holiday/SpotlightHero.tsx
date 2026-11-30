'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'motion/react'
import { ArrowRight } from '@phosphor-icons/react'
import { holidayConfig } from '@/lib/holiday'
import { HolidayDesignProps, SoldOutOverlay, belowNavbar, sans, serif } from './shared'

// The first product's photo fills the hero, like Reign's photo does on the original
export function SpotlightHero({ products }: HolidayDesignProps) {
  const [featured, ...others] = products

  const thumbnails = others.map((product) => (
    <Link key={product.id} href={`/products/${product.handle}`} className="group block">
      <div className="relative aspect-square overflow-hidden ring-1 ring-white/20 bg-[#faf9f6]">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 1024px) 30vw, 130px"
          className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        {!product.available && <SoldOutOverlay />}
      </div>
      <p className="mt-2 text-white text-xs leading-snug line-clamp-1 group-hover:text-[#C5A059] transition-colors" style={serif}>
        {product.name}
      </p>
      <p className="text-[#C5A059] text-[11px] font-semibold" style={sans}>
        {product.price}
      </p>
    </Link>
  ))

  return (
    <section id="holiday-hero" className="relative min-h-screen bg-black overflow-hidden flex items-center">
      {/* Featured photo: full-bleed on mobile, right two-thirds on desktop */}
      <div className="absolute inset-0 lg:left-auto lg:w-[68%]">
        <Image
          src={featured.image}
          alt={featured.imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 68vw"
          className="object-cover object-center"
          preload
        />
        <div className="absolute inset-0 bg-black/55 lg:hidden" />
        <div className="absolute inset-0 hidden lg:block bg-gradient-to-r from-black via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/70" />
      </div>

      <div
        className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-16"
        style={{ paddingTop: belowNavbar, paddingBottom: '6rem' }}
      >
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-4 mb-6"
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
            className="text-white leading-tight mb-6"
            style={serif}
          >
            <span className="block text-2xl sm:text-4xl lg:text-5xl">This Season, It&apos;s All About</span>
            <span className="flex items-baseline gap-2 whitespace-nowrap">
              <span className="text-[64px] sm:text-[88px] lg:text-[104px] italic font-light leading-none">ME</span>
              <span className="text-2xl sm:text-4xl lg:text-5xl italic font-light">...byREIGN</span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-gray-200 text-sm sm:text-base md:text-lg leading-relaxed font-light max-w-md mb-10"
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
              className="group flex items-center justify-center gap-3 bg-white text-black px-10 py-5 uppercase tracking-widest text-xs font-semibold transition-all duration-300 hover:bg-[#C5A059] hover:text-white"
              style={sans}
              id="holiday-hero-shop-btn"
            >
              Shop Holiday
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
            <Link
              href="/catalog"
              className="flex items-center justify-center border border-white text-white px-10 py-5 uppercase tracking-widest text-xs font-semibold transition-all duration-300 hover:bg-white hover:text-black"
              style={sans}
              id="holiday-hero-shop-all-btn"
            >
              Shop All
            </Link>
          </motion.div>

          {/* Name the product in the photo */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <Link
              href={`/products/${featured.handle}`}
              className="group mt-10 inline-block text-white/70 hover:text-white transition-colors text-[11px] uppercase tracking-[0.25em] leading-relaxed"
              style={sans}
            >
              <span className="text-[#C5A059]">Pictured</span> · {featured.name} ·{' '}
              <span className="text-white whitespace-nowrap">
                {featured.price}
                <ArrowRight
                  size={14}
                  className="inline-block ml-2 -mt-0.5 group-hover:translate-x-1 transition-transform duration-200"
                />
              </span>
            </Link>
          </motion.div>

          {/* More products: under the copy on mobile/tablet */}
          {thumbnails.length > 0 && (
            <div className="lg:hidden mt-12 grid grid-cols-3 gap-3 sm:gap-5 max-w-md">{thumbnails}</div>
          )}
        </div>
      </div>

      {/* More products: bottom-right corner on desktop */}
      {thumbnails.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="hidden lg:block absolute z-10 bottom-10 right-12 xl:right-16"
        >
          <p className="text-white/60 text-[10px] uppercase tracking-[0.3em] mb-3" style={sans}>
            Also in the collection
          </p>
          <div className="grid grid-cols-3 gap-4 w-[400px] xl:w-[440px]">{thumbnails}</div>
        </motion.div>
      )}

      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C5A059]/60 to-transparent z-10" />
    </section>
  )
}

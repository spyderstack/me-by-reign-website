import type { Metadata } from 'next'
import { Crown } from '@phosphor-icons/react/dist/ssr'
import { VipClubForm } from '@/components/vip/VipClubForm'
import { siteConfig } from '@/lib/site-config'

const description =
  'Join the ME byREIGN VIP list for exclusive sales, new products, and special offers.'

export const metadata: Metadata = {
  title: 'Join the VIP Club',
  description,
  alternates: {
    canonical: '/vip',
  },
  openGraph: {
    title: 'Join the VIP Club — ME byREIGN',
    description,
    url: `${siteConfig.url}/vip`,
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: 'ME byREIGN VIP Club' }],
  },
}

// Reign's note, word for word
const GREETING = 'Hey, family & friends! 💛✨'
const NOTE = [
  'I need a little love and support as I continue growing ME byREIGN! 🖤💛',
  'Please send me your email address and phone number if you’d like to join my VIP list for exclusive sales, new products, and special offers!',
  'I’d also love your feedback to help my small business grow! 🌸',
  'Your support means everything! Thank you! 💋',
]

const sans = { fontFamily: "'Montserrat', sans-serif" }
const serif = { fontFamily: "'Playfair Display', serif" }

export default function VipClubPage() {
  return (
    <main className="min-h-screen bg-[#0E0E0E] text-white relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-b from-[#C5A059]/10 via-transparent to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#C5A059]/5 blur-[120px] pointer-events-none" />

      <section
        className="relative max-w-6xl mx-auto px-5 sm:px-8 pb-24"
        style={{ paddingTop: 'calc(var(--banner-height, 0px) + 130px)' }}
      >
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 border border-[#C5A059]/30 bg-[#C5A059]/10 px-4 py-1.5 rounded-full mb-6">
            <Crown size={14} className="text-[#C5A059]" weight="fill" />
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A059] font-semibold" style={sans}>
              ME byREIGN VIP Club
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl text-white leading-[1.1] mb-5" style={serif}>
            Join the <span className="italic text-[#C5A059]">VIP Club</span>
          </h1>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed font-light" style={sans}>
            Exclusive sales, new products, and special offers, sent straight to you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Reign's note */}
          <article className="relative bg-[#faf9f6] text-[#1a1a1a] p-8 sm:p-12 rounded-sm shadow-2xl">
            <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent" />
            <p className="text-[#C5A059] text-[10px] uppercase tracking-[0.35em] font-bold mb-6" style={sans}>
              A note from Reign
            </p>
            <p className="text-2xl sm:text-3xl leading-snug mb-6" style={serif}>
              {GREETING}
            </p>
            <div className="space-y-4 text-[#333] text-base leading-relaxed" style={sans}>
              {NOTE.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-8 text-2xl italic text-[#1a1a1a]" style={serif}>
              — Reign
            </p>
          </article>

          {/* Sign-up form */}
          <div className="relative bg-[#151515] border border-white/10 rounded-sm p-6 sm:p-10 shadow-2xl">
            <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent opacity-80" />
            <VipClubForm />
          </div>
        </div>
      </section>
    </main>
  )
}

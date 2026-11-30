import { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { getProductsByHandles } from '@/lib/shopify/client'
import { CatalogGrid } from '@/components/catalog/CatalogGrid'
import { HeroSection } from '@/components/catalog/HeroSection'
import { CollectionJsonLd, BreadcrumbJsonLd } from '@/components/seo/JsonLd'
import { holidayConfig } from '@/lib/holiday'

// Temporary holiday listing. Turned on/off from lib/holiday.ts.

export const revalidate = 60

const url = `/catalog/${holidayConfig.slug}`

export const metadata: Metadata = {
  title: `${holidayConfig.title} — Holiday Gifts`,
  description: holidayConfig.description,
  openGraph: {
    title: `${holidayConfig.title} — ME byReign`,
    description: holidayConfig.description,
    url,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${holidayConfig.title} — ME byReign`,
    description: holidayConfig.description,
  },
  alternates: {
    canonical: url,
  },
}

export default async function HolidayCatalogPage() {
  // Keep old holiday links working after the season by sending them to the full catalog
  if (!holidayConfig.enabled) redirect('/catalog')

  const products = await getProductsByHandles(holidayConfig.productHandles)

  return (
    <main className="min-h-screen bg-white text-gray-900 antialiased">
      <CollectionJsonLd name={holidayConfig.title} description={holidayConfig.description} url={url} />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', href: '/' },
          { name: 'Catalog', href: '/catalog' },
          { name: holidayConfig.title, href: url },
        ]}
      />

      <HeroSection
        title={holidayConfig.title}
        eyebrow={holidayConfig.eyebrow}
        description={holidayConfig.description}
      />

      <CatalogGrid
        initialProducts={products}
        activeCategorySlug={holidayConfig.slug}
        title={holidayConfig.title}
      />
    </main>
  )
}

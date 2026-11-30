import { Hero }              from '@/components/home/Hero'
import { HolidayHero }       from '@/components/home/HolidayHero'
import { FeaturedProducts }  from '@/components/home/FeaturedProducts'
import { EditorialBanner }   from '@/components/home/EditorialBanner'
import { Philosophy }        from '@/components/home/Philosophy'
import { BlogPreview }       from '@/components/home/BlogPreview'
import { getAllProducts, getAllArticles, getProductsByHandles } from '@/lib/shopify/client'
import { holidayConfig, HOLIDAY_HERO_COUNT } from '@/lib/holiday'

export const revalidate = 60

export default async function HomePage() {
  const [{ products }, { articles }, holidayProducts] = await Promise.all([
    // First 4 products for the featured section
    getAllProducts({ first: 4 }),
    // 3 most recent articles for the blog preview
    getAllArticles({ first: 3 }),
    // Holiday hero products (only fetched while the holiday takeover is on)
    holidayConfig.enabled
      ? getProductsByHandles(holidayConfig.productHandles.slice(0, HOLIDAY_HERO_COUNT))
      : Promise.resolve([]),
  ])

  // Fall back to the regular hero if the holiday products can't be loaded
  const showHolidayHero = holidayConfig.enabled && holidayProducts.length > 0

  return (
    <div className="min-h-screen bg-white antialiased text-gray-900">
      <main>
        {showHolidayHero ? <HolidayHero products={holidayProducts} /> : <Hero />}
        <FeaturedProducts initialProducts={products} />
        <EditorialBanner />
        <Philosophy />
        <BlogPreview posts={articles} />
      </main>
    </div>
  )
}

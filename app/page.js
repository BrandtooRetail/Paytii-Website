import CounterHero from './components/counter/CounterHero'
import ProductSection from './components/product/ProductSection'
import VerifySection from './components/verify/VerifySection'
import WeekSection from './components/week/WeekSection'
import MarketSection from './components/market/MarketSection'
import InsightsSection from './components/insights/InsightsSection'
import ContactSection from './components/contact/ContactSection'
import { fetchSanity } from './lib/fetchSanity'

export default async function Home() {
  let posts = []
  let postsError = false

  try {
    posts = await fetchSanity(
      `*[_type == "post" && defined(slug.current)] | order(publishedAt desc)[0..2] { title, slug, publishedAt, mainImage, excerpt }`,
    ) || []
  } catch (error) {
    console.error('Could not load the latest trade discussions.', error)
    postsError = true
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      <main id="main">
        <CounterHero />

        <ProductSection />

        <VerifySection />

        <WeekSection />

        <MarketSection />

        <InsightsSection posts={posts} postsError={postsError} />

        <ContactSection />
      </main>
    </>
  )
}

import { fetchSanity } from '../lib/fetchSanity'
import { urlFor, imageDimensions } from '../../sanity/lib/image'
import Link from 'next/link'

export const metadata = {
  title: 'Trade Discussions — PAYTII',
  description: 'Trade insights, brand strategies, and retail trends from PAYTII.',
}

async function getPosts() {
  return fetchSanity(
    `*[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
      title,
      slug,
      publishedAt,
      mainImage,
      excerpt
    }`,
  )
}

export default async function InsightsPage() {
  let posts = []
  let postsError = false
  try {
    posts = (await getPosts()) || []
  } catch (error) {
    console.error('Could not load trade discussions.', error)
    postsError = true
  }

  return (
    <main className="article-list-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Trade Discussions</span>
      </nav>

      <header className="article-list-heading">
        <span className="eyebrow">PAYTII / Perspectives</span>
        <h1>Trade discussions</h1>
        <p>Trade insights, brand strategies, and retail trends from PAYTII.</p>
      </header>

      {postsError && (
        <p className="insights-status" role="status">Articles could not be loaded right now. Please try again shortly.</p>
      )}
      {!postsError && posts.length === 0 && <p className="insights-status">No posts published yet.</p>}

      <div className="article-grid">
        {posts.filter((post) => post.slug?.current).map((post) => (
          <Link
            className="article-card"
            key={post.slug.current}
            href={`/trade-discussions/${post.slug.current}`}
          >
            {post.mainImage && (
              <img
                className="article-card-image"
                src={urlFor(post.mainImage).width(900).auto('format').url()}
                alt={post.mainImage.alt || post.title}
                loading="lazy"
                decoding="async"
                {...imageDimensions(post.mainImage, 900)}
              />
            )}
            <div className="article-card-content">
              {post.publishedAt && (
                <time dateTime={post.publishedAt}>
                  {new Date(post.publishedAt).toLocaleDateString('en-IN', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    timeZone: 'Asia/Kolkata',
                  })}
                </time>
              )}
              <h2>{post.title}</h2>
              {post.excerpt && <p>{post.excerpt}</p>}
            </div>
          </Link>
        ))}
      </div>
    </main>
  )
}

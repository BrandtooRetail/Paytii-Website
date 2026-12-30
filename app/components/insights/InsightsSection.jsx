import { display, serif, mono } from '../counter/fonts'
import { urlFor, imageDimensions } from '../../../sanity/lib/image'
import './insights.css'

const IMAGE_WIDTH = 720

function getImageUrl(image) {
  if (!image?.asset?._ref) return null
  return urlFor(image).width(IMAGE_WIDTH).auto('format').url()
}

function formatDate(value) {
  return new Date(value).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'Asia/Kolkata' })
}

export default function InsightsSection({ posts, postsError }) {
  return (
    <section
      className={`ti ${display.variable} ${serif.variable} ${mono.variable}`}
      id="trade-discussions"
      aria-labelledby="ti-title"
    >
      <div className="ti-inner">
        <header className="ti-head" data-reveal>
          <p className="ti-kicker">06 — Trade discussions</p>
          <h2 id="ti-title">Ideas for a changing <em>trade landscape.</em></h2>
          <a className="ti-all" href="/trade-discussions">Explore all insights <span aria-hidden="true">↗</span></a>
        </header>

        {postsError && (
          <p className="ti-status" role="status">
            The latest articles could not be loaded. Please try again later or visit the{' '}
            <a href="/trade-discussions">insights page</a>.
          </p>
        )}
        {!postsError && posts.length === 0 && <p className="ti-status">No articles published yet.</p>}

        {posts.length > 0 && (
          <ol className="ti-list">
            {posts.filter((post) => post.slug?.current).map((post, index) => {
              const imageUrl = getImageUrl(post.mainImage)
              return (
                <li key={post.slug.current} data-reveal>
                  <a className="ti-row" href={`/trade-discussions/${post.slug.current}`}>
                    <p className="ti-meta">
                      <b>{String(index + 1).padStart(2, '0')}</b>
                      <span>Trade insight</span>
                      {post.publishedAt && <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>}
                    </p>
                    <div className="ti-text">
                      <h3>{post.title}</h3>
                      {post.excerpt && <p className="ti-excerpt">{post.excerpt}</p>}
                      <span className="ti-read">Read discussion <span aria-hidden="true">↗</span></span>
                    </div>
                    <div className="ti-image">
                      {imageUrl
                        ? <img src={imageUrl} alt={post.mainImage?.alt || post.title} loading="lazy" decoding="async" {...imageDimensions(post.mainImage, IMAGE_WIDTH)} />
                        : <span className="ti-image-empty">PAYTII / Insights</span>}
                    </div>
                  </a>
                </li>
              )
            })}
          </ol>
        )}
      </div>
    </section>
  )
}

import { fetchSanity } from '../../lib/fetchSanity'
import { urlFor, imageDimensions } from '../../../sanity/lib/image'
import { PortableText } from '@portabletext/react'
import { notFound } from 'next/navigation'
import Link from 'next/link'

export const revalidate = 60
export const dynamicParams = true

async function getPost(slug) {
  return fetchSanity(
    `*[_type == "post" && slug.current == $slug][0] {
      title,
      slug,
      publishedAt,
      mainImage,
      body,
      "author": author->name,
      seo
    }`,
    { slug },
  )
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return { robots: { index: false, follow: false } }

  const seo = post.seo || {}
  const title = seo.metaTitle || `${post.title} — PAYTII Insights`
  const description = seo.metaDescription || ''
  const ogImage = seo.ogImage
    ? urlFor(seo.ogImage).width(1200).height(630).url()
    : post.mainImage
      ? urlFor(post.mainImage).width(1200).height(630).url()
      : undefined

  return {
    title,
    description,
    alternates: {
      canonical: seo.canonicalUrl || `https://www.paytii.com/trade-discussions/${slug}`,
    },
    openGraph: {
      title,
      description,
      images: ogImage ? [ogImage] : [],
    },
  }
}

export async function generateStaticParams() {
  let slugs = []
  try {
    slugs = await fetchSanity(`*[_type == "post" && defined(slug.current)]{ "slug": slug.current }`)
  } catch (error) {
    // Pages are still rendered on demand because dynamicParams is true.
    console.error('Could not prebuild trade discussion pages.', error)
  }
  return (slugs || [])
    .filter((item) => typeof item?.slug === 'string' && item.slug.trim().length > 0)
    .map((item) => ({ slug: item.slug }))
}

export default async function PostPage({ params }) {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) notFound()

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.paytii.com' },
      { '@type': 'ListItem', position: 2, name: 'Trade Discussions', item: 'https://www.paytii.com/trade-discussions' },
      { '@type': 'ListItem', position: 3, name: post.title, item: `https://www.paytii.com/trade-discussions/${slug}` },
    ],
  }

  return (
    <main className="article-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c') }}
      />

      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/trade-discussions">Trade Discussions</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{post.title}</span>
      </nav>

      {post.mainImage && (
        <img
          className="article-cover"
          src={urlFor(post.mainImage).width(1600).auto('format').url()}
          alt={post.mainImage.alt || post.title}
          {...imageDimensions(post.mainImage, 1600)}
        />
      )}

      <header>
        <div className="article-byline">
          {post.author && <span>{post.author} · </span>}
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
        </div>
        <h1>{post.title}</h1>
      </header>

      <div className="article-body">
        {post.body && <PortableText value={post.body} />}
      </div>

      <Link className="article-back-link" href="/trade-discussions">
        <span aria-hidden="true">←</span> Back to trade discussions
      </Link>
    </main>
  )
}

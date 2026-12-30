import { NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { parseBody } from 'next-sanity/webhook'

const MAX_PATHS = 20
const BASE_PATHS = ['/', '/trade-discussions', '/sitemap.xml']

function isSafePath(path) {
  return typeof path === 'string' && path.length <= 200 && path.startsWith('/') && !path.startsWith('//')
}

function collectPaths(body) {
  const paths = new Set(BASE_PATHS)
  const slug = typeof body.slug === 'string' ? body.slug : body.slug?.current
  if (typeof slug === 'string' && /^[^/?#\s]+$/.test(slug)) {
    paths.add(`/trade-discussions/${slug}`)
  }
  if (Array.isArray(body.paths)) {
    body.paths.filter(isSafePath).forEach((path) => paths.add(path))
  }
  return [...paths].slice(0, MAX_PATHS)
}

export async function POST(request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET
  if (!secret) {
    console.error('Revalidation rejected: SANITY_REVALIDATE_SECRET is not configured.')
    return NextResponse.json({ message: 'Revalidation is not configured' }, { status: 500 })
  }

  let parsed
  try {
    parsed = await parseBody(request, secret, true)
  } catch {
    return NextResponse.json({ message: 'Invalid request body' }, { status: 400 })
  }

  if (!parsed.isValidSignature) {
    return NextResponse.json({ message: 'Invalid signature' }, { status: 401 })
  }
  if (!parsed.body || typeof parsed.body !== 'object') {
    return NextResponse.json({ message: 'Invalid request body' }, { status: 400 })
  }

  try {
    const paths = collectPaths(parsed.body)
    paths.forEach((path) => revalidatePath(path))
    return NextResponse.json({ revalidated: true, paths })
  } catch (error) {
    console.error('Revalidation failed.', error)
    return NextResponse.json({ message: 'Error revalidating' }, { status: 500 })
  }
}

import { createHash, timingSafeEqual } from 'node:crypto'
import { NextResponse } from 'next/server'

const COOKIE_NAME = 'studio_token'
const COOKIE_MAX_AGE = 60 * 60 * 8

function tokensMatch(candidate, secret) {
  if (typeof candidate !== 'string' || candidate.length === 0) return false
  // Hash both values so timingSafeEqual always compares equal-length buffers.
  const a = createHash('sha256').update(candidate).digest()
  const b = createHash('sha256').update(secret).digest()
  return timingSafeEqual(a, b)
}

function deny() {
  return new NextResponse('Access Denied', {
    status: 403,
    headers: { 'Cache-Control': 'no-store' },
  })
}

export function proxy(request) {
  const secret = process.env.STUDIO_SECRET_TOKEN
  if (!secret) return deny()

  const queryToken = request.nextUrl.searchParams.get('token')
  if (queryToken !== null) {
    if (!tokensMatch(queryToken, secret)) return deny()

    // Move the token out of the URL and into an HttpOnly cookie.
    const cleanUrl = request.nextUrl.clone()
    cleanUrl.searchParams.delete('token')
    const response = NextResponse.redirect(cleanUrl, 307)
    response.cookies.set(COOKIE_NAME, queryToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/studio',
      maxAge: COOKIE_MAX_AGE,
    })
    response.headers.set('Cache-Control', 'no-store')
    return response
  }

  if (!tokensMatch(request.cookies.get(COOKIE_NAME)?.value, secret)) return deny()

  return NextResponse.next()
}

export const config = {
  matcher: ['/studio', '/studio/:path*'],
}

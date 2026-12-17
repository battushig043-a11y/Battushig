import { toNextJsHandler } from 'better-auth/next-js'
import { auth } from '@/lib/auth'

const handlers = toNextJsHandler(auth)

export async function GET(request: Request) {
  if (process.env.GITHUB_PAGES === 'true') return new Response(null, { status: 404 })
  return handlers.GET(request)
}

export async function POST(request: Request) {
  if (process.env.GITHUB_PAGES === 'true') return new Response(null, { status: 404 })
  return handlers.POST(request)
}

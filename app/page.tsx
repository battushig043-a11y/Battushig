import { getCurrentUser } from '@/lib/session'
import { SiteHeader } from '@/components/landing/site-header'
import { Hero } from '@/components/landing/hero'
import { Features } from '@/components/landing/features'

export default async function HomePage() {
  const current = await getCurrentUser()
  const signedIn = Boolean(current)

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader signedIn={signedIn} />
      <main className="flex-1">
        <Hero signedIn={signedIn} />
        <Features />
      </main>
      <footer className="border-t">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 px-6 py-6 text-sm text-muted-foreground md:flex-row">
          <span>© 2026 Ажилтан</span>
          <span>Ажилчдын бүртгэлийн систем</span>
        </div>
      </footer>
    </div>
  )
}

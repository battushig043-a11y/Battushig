import { Logo } from '@/components/logo'
import { HeroScene } from '@/components/landing/hero-scene'
import { SceneBoundary } from '@/components/landing/scene-boundary'

export function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <main className="flex flex-col justify-center gap-10 px-6 py-10 md:px-16">
        <Logo />
        <div className="flex w-full max-w-sm flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h1 className="font-display text-3xl font-semibold tracking-tight">{title}</h1>
            <p className="leading-relaxed text-muted-foreground">{subtitle}</p>
          </div>
          {children}
        </div>
      </main>
      <aside className="relative hidden border-l bg-card lg:block" aria-hidden="true">
        <div className="grid-bg absolute inset-0" />
        <div className="absolute inset-0">
          <SceneBoundary>
            <HeroScene />
          </SceneBoundary>
        </div>
      </aside>
    </div>
  )
}

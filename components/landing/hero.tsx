import Link from 'next/link'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { HeroScene } from '@/components/landing/hero-scene'
import { SceneBoundary } from '@/components/landing/scene-boundary'

export function Hero() {
  return (
    <section className="relative mx-auto grid w-full max-w-7xl items-center gap-8 px-6 pb-16 pt-4 lg:min-h-[78vh] lg:grid-cols-2">
      <div className="relative z-10 flex flex-col items-start gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <span className="flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs text-muted-foreground">
          <ShieldCheck className="size-3.5 text-accent" aria-hidden="true" />
          Хөтөч дээр ажиллах туршилтын хувилбар
        </span>
        <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-balance md:text-6xl">
          Багаа нэг дороос <span className="text-primary">бүртгэж</span>, удирд.
        </h1>
        <p className="max-w-lg text-lg leading-relaxed text-muted-foreground text-pretty">
          Ажилтны жагсаалт болон ирцийн бүртгэлийг туршиж үзээрэй. Өөрчлөлтүүд зөвхөн таны энэ хөтөчид хадгалагдана.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="lg" className="h-11 px-5" render={<Link href="/demo" />} nativeButton={false}>
            Демо үзэх
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
          <Button size="lg" className="h-11 px-5" variant="outline" render={<Link href="#features" />} nativeButton={false}>
            Боломжууд
          </Button>
        </div>
      </div>
      <div className="relative h-[420px] w-full md:h-[560px]">
        <div className="grid-bg absolute inset-0" aria-hidden="true" />
        <SceneBoundary>
          <HeroScene />
        </SceneBoundary>
      </div>
    </section>
  )
}

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function DemoRouteFallback({ title }: { title: string }) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col items-start justify-center gap-5 px-6 py-16">
      <p className="text-sm font-medium text-accent">ТУРШИЛТЫН ХУВИЛБАР</p>
      <h1 className="font-display text-3xl font-semibold">{title}</h1>
      <p className="max-w-lg leading-relaxed text-muted-foreground">
        Энэ хувилбарт нэвтрэх болон серверийн бүртгэл ашиглахгүй. Ажилтны самбарыг жишээ өгөгдлөөр туршина уу.
      </p>
      <Button render={<Link href="/demo" />} nativeButton={false}>
        Демо нээх
        <ArrowRight aria-hidden="true" />
      </Button>
    </main>
  )
}
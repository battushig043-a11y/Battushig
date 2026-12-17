import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Logo } from '@/components/logo'

export function SiteHeader() {
  return (
    <header className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6">
      <Logo />
      <nav aria-label="Үндсэн цэс" className="flex items-center gap-2">
        <Link href="#features" className="hidden px-3 text-sm text-muted-foreground transition-colors hover:text-foreground md:block">
          Боломжууд
        </Link>
        <Button variant="outline" render={<Link href="/demo" />} nativeButton={false}>
          Демо үзэх
        </Button>
        <Button render={<Link href="/demo#business" />} nativeButton={false}>
          Бизнесээ тохируулах
        </Button>
      </nav>
    </header>
  )
}

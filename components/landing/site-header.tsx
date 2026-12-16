import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Logo } from '@/components/logo'

export function SiteHeader({ signedIn }: { signedIn: boolean }) {
  return (
    <header className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6">
      <Logo />
      <nav aria-label="Үндсэн цэс" className="flex items-center gap-2">
        <Link href="#features" className="hidden px-3 text-sm text-muted-foreground transition-colors hover:text-foreground md:block">
          Боломжууд
        </Link>
        {signedIn ? (
          <Button render={<Link href="/dashboard" />} nativeButton={false}>
            Хяналтын самбар
          </Button>
        ) : (
          <>
            <Button variant="ghost" render={<Link href="/sign-in" />} nativeButton={false}>
              Нэвтрэх
            </Button>
            <Button render={<Link href="/sign-up" />} nativeButton={false}>
              Бүртгүүлэх
            </Button>
          </>
        )}
      </nav>
    </header>
  )
}

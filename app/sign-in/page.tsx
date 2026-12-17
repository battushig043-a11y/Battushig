import { AuthForm } from '@/components/auth-form'
import { AuthShell } from '@/components/auth-shell'

export default function SignInPage() {
  if (process.env.GITHUB_PAGES === 'true') {
    return <main className="flex min-h-screen items-center justify-center p-6"><a href="/demo" className="text-primary underline">Бизнесийн демог нээх</a></main>
  }

  return (
    <AuthShell title="Нэвтрэх" subtitle="Бизнесийн админ эсвэл бүртгэлтэй ажилтны системд нэвтэрнэ үү.">
      <AuthForm mode="sign-in" />
    </AuthShell>
  )
}

import { AuthForm } from '@/components/auth-form'
import { AuthShell } from '@/components/auth-shell'

export default function SignUpPage() {
  if (process.env.GITHUB_PAGES === 'true') {
    return <main className="flex min-h-screen items-center justify-center p-6"><a href="/demo#business" className="text-primary underline">Бизнесийн демог тохируулах</a></main>
  }

  return (
    <AuthShell title="Бизнесээ бүртгэх" subtitle="Бизнесийн эзэн имэйлээр бүртгүүлж, дараа нь өөрийн ажилтнуудыг админ самбараас бүртгэнэ.">
      <AuthForm mode="sign-up" />
    </AuthShell>
  )
}

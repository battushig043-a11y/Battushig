import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/lib/session'
import { AuthShell } from '@/components/auth-shell'
import { AuthForm } from '@/components/auth-form'

export default async function SignInPage() {
  if (await getCurrentUser()) redirect('/dashboard')
  return (
    <AuthShell title="Тавтай морил" subtitle="Бүртгэлтэй имэйл, нууц үгээрээ нэвтэрнэ үү.">
      <AuthForm mode="sign-in" />
    </AuthShell>
  )
}

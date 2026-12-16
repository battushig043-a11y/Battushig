import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/lib/session'
import { AuthShell } from '@/components/auth-shell'
import { AuthForm } from '@/components/auth-form'

export default async function SignUpPage() {
  if (await getCurrentUser()) redirect('/dashboard')
  return (
    <AuthShell title="Бүртгэл үүсгэх" subtitle="Шинэ хэрэглэгч энгийн эрхтэйгээр бүртгэгдэнэ.">
      <AuthForm mode="sign-up" />
    </AuthShell>
  )
}

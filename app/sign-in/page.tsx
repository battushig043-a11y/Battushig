import { AuthForm } from '@/components/auth-form'
import { AuthShell } from '@/components/auth-shell'

export default function SignInPage() {
  return (
    <AuthShell title="Нэвтрэх" subtitle="Ажлын бүртгэлийн системд нэвтэрнэ үү.">
      <AuthForm mode="sign-in" />
    </AuthShell>
  )
}

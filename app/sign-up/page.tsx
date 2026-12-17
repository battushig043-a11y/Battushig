import { AuthForm } from '@/components/auth-form'
import { AuthShell } from '@/components/auth-shell'

export default function SignUpPage() {
  return (
    <AuthShell title="Бүртгүүлэх" subtitle="Ажилтны бүртгэлээр шинэ хэрэглэгч үүсгэнэ үү.">
      <AuthForm mode="sign-up" />
    </AuthShell>
  )
}

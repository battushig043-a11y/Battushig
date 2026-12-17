import { AuthForm } from '@/components/auth-form'
import { AuthShell } from '@/components/auth-shell'

export default function SignUpPage() {
  return (
    <AuthShell title="Бизнесээ бүртгэх" subtitle="Бизнесийн эзэн имэйлээр бүртгүүлж, дараа нь өөрийн ажилтнуудыг админ самбараас бүртгэнэ.">
      <AuthForm mode="sign-up" />
    </AuthShell>
  )
}

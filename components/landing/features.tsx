import { Building2, KeyRound, Lock, UserPlus } from 'lucide-react'

const FEATURES = [
  {
    icon: UserPlus,
    title: 'Хурдан бүртгэл',
    text: 'Нэр, имэйл, утас, албан тушаал, хэлтэс, цалинг нэг маягтаар бүртгэнэ.',
  },
  {
    icon: KeyRound,
    title: 'Хоёр түвшний эрх',
    text: 'Админ бүх зүйлийг удирдана. Хэрэглэгч зөвхөн ажилчдын жагсаалтыг харна.',
  },
  {
    icon: Lock,
    title: 'Нууц мэдээлэл хамгаалагдсан',
    text: 'Цалингийн мэдээлэл зөвхөн админд серверээс илгээгдэнэ.',
  },
  {
    icon: Building2,
    title: 'Хэлтсээр харах',
    text: 'Хэлтэс бүрийн ажилтны тоо, идэвхтэй болон чөлөөтэй ажилчдыг шууд харна.',
  },
]

export function Features() {
  return (
    <section id="features" className="mx-auto w-full max-w-7xl px-6 py-20">
      <div className="flex flex-col gap-3">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-balance md:text-4xl">
          Хүний нөөцөд хэрэгтэй бүхэн
        </h2>
        <p className="max-w-xl leading-relaxed text-muted-foreground">
          Илүүдэл зүйлгүй, өдөр тутмын ажилд зориулсан энгийн хэрэгсэл.
        </p>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map(({ icon: Icon, title, text }) => (
          <article key={title} className="flex flex-col gap-4 rounded-2xl border bg-card p-6 transition-colors hover:border-primary/60">
            <Icon className="size-6 text-primary" aria-hidden="true" />
            <h3 className="font-display text-base font-semibold">{title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

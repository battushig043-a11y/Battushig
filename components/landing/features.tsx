import { Building2, Clock3, HardDrive, UserPlus } from 'lucide-react'

const FEATURES = [
  {
    icon: UserPlus,
    title: 'Өөрийн ажилтнуудыг бүртгэх',
    text: 'Бизнесийн админ сервер самбараас нэр, имэйл, утас, албан тушаал, хэлтэс, цалинг бүртгэнэ.',
  },
  {
    icon: Clock3,
    title: 'Ирцийн бүртгэл',
    text: 'Ажилтан бүрийн ирсэн, гарсан цагаар зураг болон байршлын мэдээллийг серверт хадгална.',
  },
  {
    icon: HardDrive,
    title: 'Серверт хадгалах',
    text: 'Ажилтан, хэрэглэгч болон ирцийн мэдээлэл PostgreSQL серверт хадгалагдана.',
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

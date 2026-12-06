import Image from 'next/image'

const projects = [
  {
    title: 'AIaaS',
    category: 'AI Solution',
    description:
      'Automation and intelligence workflows shaped to reduce repetitive effort while keeping the user experience clear and trustworthy.',
    focus: 'Designed for operational efficiency and better decision support.',
    tech: ['Python', 'AWS', 'API integration'],
    image: '/images/portfolio/aiaas.png',
  },
  {
    title: 'SaaS',
    category: 'Software Platform',
    description:
      'Subscription-ready product foundations with structured dashboards, account management, and a UX system that supports growth.',
    focus: 'Designed for repeatable onboarding and scalable product delivery.',
    tech: ['Next.js', 'Node.js', 'Docker'],
    image: '/images/portfolio/saas.png',
  },
  {
    title: 'Cloud Migration Platform',
    category: 'Cloud Solution',
    description:
      'Modernization workflows and cloud planning designed to make technical change feel controlled, visible, and manageable.',
    focus: 'Designed for complex transitions that need clarity, not disruption.',
    tech: ['AWS', 'Docker', 'Cloud architecture'],
    image: '/images/portfolio/cloud.png',
  },
]

export default function Portfolio({ locale = 'en' }) {
  const my = locale === 'my'
  const translations = [
    {
      title: 'AIaaS',
      category: 'AI Solution',
      description: 'ထပ်တလဲလဲ လုပ်နေရတဲ့ အလုပ်တွေကို လျှော့ချပေးပြီး သုံးရရှင်းလင်းကာ စိတ်ချရတဲ့ Automation နဲ့ AI Workflow များ။',
      focus: 'လုပ်ငန်းပိုမိုထိရောက်စေဖို့နဲ့ ဆုံးဖြတ်ချက်ချရာမှာ ပိုကောင်းတဲ့ အထောက်အကူရစေဖို့ ဒီဇိုင်းဆွဲထားပါတယ်။',
      tech: ['Python', 'AWS', 'API Integration'],
    },
    {
      title: 'SaaS',
      category: 'Software Platform',
      description: 'စနစ်တကျ ဖွဲ့စည်းထားတဲ့ Dashboard၊ အကောင့်စီမံခန့်ခွဲမှုနဲ့ လုပ်ငန်းတိုးချဲ့မှုကို ပံ့ပိုးပေးမယ့် UX စနစ်ပါဝင်တဲ့ Subscription-ready Platform များ။',
      focus: 'အသုံးပြုသူအသစ်တွေ Onboarding ချောမွေ့စေဖို့နဲ့ ရေရှည်တိုးချဲ့နိုင်တဲ့ Product ဖြစ်စေဖို့ ဒီဇိုင်းဆွဲထားပါတယ်။',
      tech: ['Next.js', 'Node.js', 'Docker'],
    },
    {
      title: 'Cloud Migration Platform',
      category: 'Cloud Solution',
      description: 'နည်းပညာစနစ် ပြောင်းရွှေ့မှုတွေကို ထိန်းချုပ်နိုင်ပြီး ရှင်းလင်းမြင်သာကာ စီမံရလွယ်စေမယ့် စနစ်အဆင့်မြှင့်တင်ရေး Workflow နဲ့ Cloud အစီအစဉ်များ။',
      focus: 'ရှုပ်ထွေးတဲ့ စနစ်ပြောင်းရွှေ့မှုတွေကို လုပ်ငန်းမထိခိုက်စေဘဲ ရှင်းရှင်းလင်းလင်း စီမံနိုင်ဖို့ ဒီဇိုင်းဆွဲထားပါတယ်။',
      tech: ['AWS', 'Docker', 'Cloud Architecture'],
    },
  ]
  const localizedProjects = projects.map((project, index) => my ? { ...project, ...translations[index] } : project)
  return (
    <section
      id="portfolio"
      className="section-shell bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:max-w-3xl">
          <span className="section-label">{my ? 'Solution နမူနာများ' : 'Solution Examples'}</span>
          <h2 className="text-2xl font-bold tracking-[-0.03em] text-[var(--color-ink)] md:text-3xl lg:text-4xl">
            {my ? 'Feature ထည့်ရုံသက်သက်မဟုတ်ဘဲ လုပ်ငန်းလိုအပ်ချက်ကို တကယ်ဖြေရှင်းပေးမယ့် Digital Product များ' : 'Digital products shaped around business clarity, not just feature delivery.'}
          </h2>
          <p className="text-sm leading-7 text-[var(--color-muted)] md:text-base">
            {my ? 'ဒါတွေက ကျွန်တော်တို့ တည်ဆောက်ပေးနိုင်တဲ့ Solution နယ်ပယ် နမူနာတွေဖြစ်ပြီး ထုတ်ပြန်ထားတဲ့ Client Case Study တွေတော့ မဟုတ်ပါဘူး။ သက်ဆိုင်ရာ Demo တွေနဲ့ ခွင့်ပြုချက်နဲ့ ပြသနိုင်တဲ့ လက်ရာတွေကို ကြည့်ချင်ရင် ကျွန်တော်တို့နဲ့ တိုက်ရိုက်ဆွေးနွေးနိုင်ပါတယ်။' : <>Illustrative solution areas, not published client case studies. Talk to us
            about relevant demonstrations and the work we can share with permission.</>}
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {localizedProjects.map((project) => (
            <article
              key={project.title}
              className="panel-card overflow-hidden rounded-xl transition hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]"
            >
              <div className="relative h-52 w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 33vw, 100vw"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.04)_0%,rgba(15,23,42,0.48)_100%)]" />
                <div className="absolute bottom-4 left-4">
                  <span className="inline-flex rounded-lg border border-white/20 bg-white/[0.1] px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold tracking-[-0.02em] text-[var(--color-ink)]">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                  {project.description}
                </p>

                <p className="mt-4 rounded-lg bg-[var(--color-brand-soft)] px-4 py-3 text-sm font-medium leading-6 text-[var(--color-brand-deep)]">
                  {project.focus}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-[var(--color-line)] bg-[var(--color-bg-alt)] px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-muted)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

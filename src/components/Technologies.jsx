import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faAws,
  faNodeJs,
  faPython,
  faReact,
} from '@fortawesome/free-brands-svg-icons'
import {
  SiLaravel,
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si'

const technologies = [
  { name: 'Next.js', icon: <SiNextdotjs size="1em" className="inline-block" />, color: 'text-white' },
  { name: 'React', icon: <FontAwesomeIcon icon={faReact} />, color: 'text-cyan-300' },
  {
    name: 'Tailwind CSS',
    icon: <SiTailwindcss size="1em" className="inline-block" />,
    color: 'text-sky-300',
  },
  {
    name: 'TypeScript',
    icon: <SiTypescript size="1em" className="inline-block" />,
    color: 'text-blue-300',
  },
  { name: 'Node.js', icon: <FontAwesomeIcon icon={faNodeJs} />, color: 'text-emerald-300' },
  { name: 'Python', icon: <FontAwesomeIcon icon={faPython} />, color: 'text-amber-300' },
  { name: 'AWS', icon: <FontAwesomeIcon icon={faAws} />, color: 'text-orange-300' },
  { name: 'Laravel', icon: <SiLaravel size="1em" className="inline-block" />, color: 'text-rose-300' },
]

export default function Technologies({ locale = 'en' }) {
  const my = locale === 'my'
  return (
    <section
      id="technologies"
      data-snow-surface="dark"
      className="section-shell bg-[#0B1220] py-20 text-white md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 border-b border-[#1E293B] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="section-label section-label--dark">
              {my ? 'အသုံးပြုတဲ့ နည်းပညာများ' : 'Technologies'}
            </span>
            <h2 className="mt-4 max-w-3xl text-3xl font-normal tracking-tight text-white md:text-4xl">
              {my ? 'တည်ငြိမ်ပြီး ထိန်းသိမ်းရလွယ်ကာ ရေရှည်တိုးချဲ့နိုင်မယ့် ခေတ်မီနည်းပညာများ' : 'Modern tools selected for stability, maintainability, and long-term growth.'}
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-7 text-[#CBD5E1]">
            {my ? 'မလိုအပ်ဘဲ မရှုပ်ထွေးစေဘဲ မြန်ဆန်တဲ့ UI တွေ၊ စိတ်ချရတဲ့ Backend Workflow တွေနဲ့ Cloud ပေါ်မှာ အလွယ်တကူ Deploy လုပ်နိုင်ဖို့ ကျွန်တော်တို့ရဲ့ Tech Stack ကို ရွေးချယ်အသုံးပြုထားပါတယ်။' : <>Our stack supports fast interfaces, dependable backend workflows,
            and cloud-ready delivery while staying pragmatic about complexity.</>}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 border-l border-t border-[#1E293B] sm:grid-cols-4">
          {technologies.map((tech, idx) => (
            <div
              key={tech.name}
              className="group flex flex-col items-start justify-between border-b border-r border-[#1E293B] bg-[#111C30]/50 p-6 transition-colors hover:bg-[#132238]"
            >
              <div className="flex w-full items-center justify-between">
                <div className={`text-2xl ${tech.color}`}>{tech.icon}</div>
                <span className="font-mono text-[11px] text-[#64748B]">
                  0{idx + 1}
                </span>
              </div>
              <p className="mt-5 text-sm font-semibold tracking-wide text-white">
                {tech.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

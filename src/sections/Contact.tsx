import { Mail, MapPin, Phone } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-28">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="reveal brutal relative rounded-3xl bg-[#FFD21F] p-10 text-center md:p-16">
          <span className="absolute -top-5 left-1/2 -translate-x-1/2 -rotate-3 rounded-lg border-[1.5px] border-[#111] bg-white px-4 py-1.5 font-mono-tech text-xs font-bold shadow-[3px_3px_0_#111]">
            GET IN TOUCH ✉️
          </span>

          <h2 className="font-serif-sc mt-4 text-4xl font-black tracking-tight text-[#111] md:text-5xl">
            一起聊聊 AI 落地
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[#111]/70">
            无论是 AI 培训、企业 AI 落地咨询，还是产品合作与内容共创——
            欢迎随时联系我，期待与你的下一次对话。
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:411202921@qq.com"
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#111] bg-[#111] px-7 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" />
              411202921@qq.com
            </a>
            <a
              href="tel:15056081301"
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#111] bg-white px-7 py-3.5 text-sm font-bold text-[#111] transition-all duration-200 hover:-translate-y-0.5"
            >
              <Phone className="h-4 w-4" />
              150 5608 1301
            </a>
          </div>

          <p className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-[#111]/55">
            <MapPin className="h-4 w-4" />
            安徽 · 合肥
          </p>
        </div>
      </div>
    </section>
  )
}

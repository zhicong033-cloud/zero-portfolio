import { Link } from 'react-router'
import { ArrowRight, PenLine } from 'lucide-react'
import { articles } from '@/data/articles'

export default function Writings() {
  return (
    <section id="writings" className="dots-bg relative border-t-[1.5px] border-[#111] py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="reveal mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono-tech mb-3 text-xs font-medium tracking-[0.35em] text-[#111]/50">
              WRITINGS
            </p>
            <h2 className="font-serif-sc text-4xl font-black tracking-tight text-[#111] md:text-5xl">
              我的<span className="marker">文章</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#111]/50">
            记录一个 AI 时代实践者的思考与实操——会持续更新。
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {articles.map((a, i) => (
            <Link
              key={a.slug}
              to={`/writing/${a.slug}`}
              className={`reveal reveal-delay-${i + 1} group block`}
            >
              <article className="brutal flex h-full flex-col rounded-2xl bg-white p-8">
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-mono-tech text-xs font-medium text-[#111]/45">
                    {a.date} · {a.readTime} read
                  </span>
                  <PenLine className="h-4 w-4 text-[#111]/30 transition-colors group-hover:text-[#111]" />
                </div>
                <h3 className="font-serif-sc mb-3 text-2xl font-black leading-snug text-[#111] group-hover:underline group-hover:decoration-[#FFD21F] group-hover:decoration-4 group-hover:underline-offset-4">
                  {a.title}
                </h3>
                <p className="mb-6 flex-1 text-sm leading-relaxed text-[#111]/55">
                  {a.subtitle}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {a.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border-[1.5px] border-[#111] bg-[#FFF3C4] px-2.5 py-0.5 text-[11px] font-medium text-[#111]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-bold text-[#111]">
                    阅读
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

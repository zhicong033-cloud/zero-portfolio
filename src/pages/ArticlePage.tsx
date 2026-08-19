import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import { ArrowLeft, CalendarDays, Clock3 } from 'lucide-react'
import { articles, type Block } from '@/data/articles'
import Navbar from '@/sections/Navbar'
import Footer from '@/sections/Footer'

/** 渲染行内 **加粗** */
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('**') && part.endsWith('**') ? (
          <strong key={i} className="font-bold text-[#111]">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  )
}

function ArticleBlock({ block }: { block: Block }) {
  switch (block.type) {
    case 'h2':
      return (
        <h2 className="font-serif-sc mt-14 text-2xl font-black text-[#111] md:text-3xl">
          <span className="marker">{block.text}</span>
        </h2>
      )
    case 'h3':
      return (
        <h3 className="font-serif-sc mt-10 text-xl font-black text-[#111] md:text-2xl">
          {block.text}
        </h3>
      )
    case 'quote':
      return (
        <blockquote className="my-6 rounded-xl border-[1.5px] border-[#111] bg-[#FFF3C4] p-5 text-[15px] leading-relaxed text-[#111]/85 shadow-[4px_4px_0_#111]">
          <Inline text={block.text} />
        </blockquote>
      )
    case 'list':
      return (
        <ol className="my-6 space-y-3">
          {block.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3 rounded-xl border-[1.5px] border-[#111]/15 bg-white p-4 text-[15px] leading-relaxed text-[#111]/80">
              <span className="font-mono-tech mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-[1.5px] border-[#111] bg-[#FFD21F] text-xs font-bold">
                {i + 1}
              </span>
              <span>
                <Inline text={item} />
              </span>
            </li>
          ))}
        </ol>
      )
    default:
      return (
        <p className="mt-6 text-[17px] leading-[1.9] text-[#111]/75">
          <Inline text={block.text} />
        </p>
      )
  }
}

export default function ArticlePage() {
  const { slug } = useParams()
  const article = articles.find((a) => a.slug === slug)

  useEffect(() => {
    window.scrollTo(0, 0)
    if (article) document.title = `${article.title} | ZeroZhu`
    return () => {
      document.title = 'ZeroZhu · 朱智聪 | AI 创业者'
    }
  }, [article])

  if (!article) {
    return (
      <div className="flex min-h-screen flex-col bg-[#FFFDF6]">
        <Navbar />
        <main className="flex flex-1 items-center justify-center pt-24">
          <div className="text-center">
            <p className="font-serif-sc text-3xl font-black text-[#111]">文章不存在</p>
            <Link to="/" className="mt-6 inline-block rounded-full border-[1.5px] border-[#111] bg-[#FFD21F] px-6 py-2.5 text-sm font-bold shadow-[3px_3px_0_#111]">
              返回首页
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FFFDF6]">
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 pb-28 pt-36 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#111]/50 transition-colors hover:text-[#111]"
        >
          <ArrowLeft className="h-4 w-4" />
          返回首页
        </Link>

        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-2">
            {article.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border-[1.5px] border-[#111] bg-[#FFD21F] px-3 py-1 text-xs font-bold text-[#111]"
              >
                {t}
              </span>
            ))}
          </div>
          <h1 className="font-serif-sc mt-6 text-3xl font-black leading-snug text-[#111] md:text-4xl">
            {article.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#111]/55">{article.subtitle}</p>
          <div className="font-mono-tech mt-6 flex items-center gap-5 border-y-[1.5px] border-[#111]/15 py-4 text-xs text-[#111]/50">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5" />
              {article.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="h-3.5 w-3.5" />
              {article.readTime} read
            </span>
            <span className="ml-auto font-bold text-[#111]/70">By ZeroZhu</span>
          </div>
        </header>

        <article className="mt-4">
          {article.blocks.map((b, i) => (
            <ArticleBlock key={i} block={b} />
          ))}
        </article>

        <div className="mt-16 rounded-2xl border-[1.5px] border-[#111] bg-[#FFD21F] p-8 text-center shadow-[5px_5px_0_#111]">
          <p className="font-serif-sc text-xl font-black text-[#111]">觉得有收获？</p>
          <p className="mt-2 text-sm text-[#111]/70">
            欢迎来聊聊 AI 培训、企业落地或内容共创。
          </p>
          <a
            href="mailto:411202921@qq.com"
            className="mt-5 inline-block rounded-full border-[1.5px] border-[#111] bg-[#111] px-7 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
          >
            联系我 →
          </a>
        </div>
      </main>
      <Footer />
    </div>
  )
}

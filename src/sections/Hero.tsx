import { ArrowDown } from 'lucide-react'

/**
 * 首页 Hero — 明亮编辑风
 * 可选视频背景：把 hero.mp4 放入 public/ 后，会以浅色蒙版叠加显示
 */
export default function Hero() {
  return (
    <section
      id="home"
      className="dots-bg relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      {/* 可选视频背景（存在 public/hero.mp4 时生效）*/}
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-1000"
        src={`${import.meta.env.BASE_URL}hero.mp4`}
        autoPlay
        muted
        loop
        playsInline
        onCanPlay={(e) => {
          e.currentTarget.style.opacity = '0.18'
        }}
      />

      {/* 装饰色块 */}
      <div className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-[#FFD21F] opacity-60 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-24 h-64 w-64 rounded-full bg-[#FFE98A] opacity-70 blur-3xl" />
      <div className="animate-spin-slow pointer-events-none absolute right-[12%] top-[22%] hidden text-5xl lg:block">
        ✳️
      </div>
      <div className="animate-float pointer-events-none absolute left-[8%] top-[30%] hidden text-4xl lg:block">
        ⚡
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 lg:px-8">
        <p
          className="hero-line mb-7 inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#111] bg-white px-4 py-1.5 font-mono-tech text-xs font-medium tracking-[0.2em] shadow-[3px_3px_0_#111]"
          style={{ animationDelay: '0.1s' }}
        >
          <span className="h-2 w-2 rounded-full bg-[#FFD21F] ring-1 ring-[#111]" />
          AI · ONE-PERSON COMPANY · EST.2026
        </p>

        <h1
          className="hero-line font-serif-sc text-[clamp(2.8rem,7.5vw,6rem)] font-black leading-[1.08] tracking-tight text-[#111]"
          style={{ animationDelay: '0.25s' }}
        >
          你好，我是
          <br />
          <span className="marker">朱智聪</span>
          <span className="font-mono-tech ml-4 align-middle text-[clamp(1.4rem,3.5vw,2.6rem)] font-bold text-[#111]/35">
            ZeroZhu
          </span>
        </h1>

        <p
          className="hero-line mt-8 max-w-2xl text-lg font-light leading-relaxed text-[#111]/65 md:text-xl"
          style={{ animationDelay: '0.45s' }}
        >
          4 年金融 + 7 年咨询的职场老兵，2026 年 All in AI，
          <br className="hidden md:block" />
          现为<span className="font-medium text-[#111]">一人公司（OPC）创业者</span>——
          专注 AI 培训、企业 AI 落地咨询与 AI 产品独立开发。
        </p>

        <div
          className="hero-line mt-10 flex flex-wrap items-center gap-4"
          style={{ animationDelay: '0.65s' }}
        >
          <a
            href="#writings"
            className="rounded-full border-[1.5px] border-[#111] bg-[#111] px-8 py-3.5 text-sm font-bold text-white shadow-[4px_4px_0_#FFD21F] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#FFD21F]"
          >
            读我的文章 →
          </a>
          <a
            href="#about"
            className="rounded-full border-[1.5px] border-[#111] bg-white px-8 py-3.5 text-sm font-bold text-[#111] shadow-[4px_4px_0_#111] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFD21F] hover:shadow-[6px_6px_0_#111]"
          >
            认识一下我
          </a>
        </div>
      </div>

      <a
        href="#about"
        className="animate-float absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-[#111]/40 transition-colors hover:text-[#111]"
        aria-label="向下滚动"
      >
        <ArrowDown className="h-5 w-5" />
      </a>
    </section>
  )
}

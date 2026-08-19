const TAGS = [
  'AI 培训与赋能',
  'AI 产品独立开发',
  '政策咨询与申报',
  '产业资源对接',
  '数字化转型咨询',
  '政企项目管理',
]

export default function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="reveal mb-14">
          <p className="font-mono-tech mb-3 text-xs font-medium tracking-[0.35em] text-[#111]/50">
            ABOUT ME
          </p>
          <h2 className="font-serif-sc text-4xl font-black tracking-tight text-[#111] md:text-5xl">
            关于<span className="marker">我</span>
          </h2>
        </div>

        <div className="grid items-center gap-14 lg:grid-cols-[380px_1fr]">
          {/* 肖像 */}
          <div className="reveal reveal-delay-1 relative mx-auto w-full max-w-[360px]">
            <div className="brutal overflow-hidden rounded-3xl bg-white p-3">
              <img
                src={`${import.meta.env.BASE_URL}images/portrait.jpg`}
                alt="朱智聪 ZeroZhu"
                className="w-full rounded-2xl object-cover"
              />
              <div className="flex items-center justify-between px-2 pb-1 pt-4">
                <div>
                  <p className="font-serif-sc text-lg font-bold text-[#111]">朱智聪</p>
                  <p className="text-xs text-[#111]/50">合肥小满智媒科技有限公司 · 创始人</p>
                </div>
                <span className="text-2xl">👋</span>
              </div>
            </div>
            <span className="absolute -right-3 -top-3 rotate-6 rounded-lg border-[1.5px] border-[#111] bg-[#FFD21F] px-3 py-1 font-mono-tech text-xs font-bold shadow-[3px_3px_0_#111]">
              OPC · 2026
            </span>
          </div>

          {/* 介绍 */}
          <div className="reveal reveal-delay-2 space-y-6 text-base leading-relaxed text-[#111]/70 md:text-lg">
            <p>
              我曾是金融行业的「老兵」——在浦发银行服务过个人与高净值客户；也在咨询行业深耕
              7 年，从一线产品代表做到管理咨询事业部副总，服务过省经信厅、科大硅谷等政企客户。
            </p>
            <p>
              2026 年，AI 智能体元年到来。我选择
              <span className="marker mx-1 font-bold text-[#111]">All in AI</span>，
              创立合肥小满智媒科技有限公司，成为一名一人公司（OPC）创业者——
              用 AI 放大个体的能力边界，一个人完成过去需要一个团队才能做的事。
            </p>
            <p>
              现在，我专注于 AI 技术的应用落地：为政府、国企、律所交付 AI 培训与赋能方案，
              独立开发 AI 产品工具，也持续通过写作，分享一个普通职场人驾驭 AI 的方法与思考。
            </p>

            {/* 能力标签 */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              {TAGS.map((t) => (
                <span
                  key={t}
                  className="rounded-full border-[1.5px] border-[#111] bg-white px-4 py-1.5 text-sm font-medium text-[#111] transition-colors hover:bg-[#FFD21F]"
                >
                  {t}
                </span>
              ))}
            </div>

            <p className="border-l-4 border-[#FFD21F] pl-5 font-serif-sc text-lg font-bold text-[#111]">
              「淘汰你的从来不是 AI，而是那些比你更早学会用 AI 的人。」
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

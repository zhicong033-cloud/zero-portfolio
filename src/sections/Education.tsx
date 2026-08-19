const EDUCATION = [
  {
    img: 'images/edu-ustc.jpg',
    period: '2018 — 2020',
    school: '中国科学技术大学',
    degree: '工商管理专业 · 硕士研究生（全日制）',
    note: '国内顶尖 985 高校，系统的管理科学与工程思维训练。',
    rotate: 'md:-rotate-1',
  },
  {
    img: 'images/edu-shzu.jpg',
    period: '2010 — 2014',
    school: '石河子大学',
    degree: '金融学专业 · 本科（全日制）',
    note: '国家「211 工程」高校，金融学的起点，也是职业生涯的底色。',
    rotate: 'md:rotate-1',
  },
]

export default function Education() {
  return (
    <section id="education" className="relative border-y-[1.5px] border-[#111] bg-[#FFD21F]/25 py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="reveal mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono-tech mb-3 text-xs font-medium tracking-[0.35em] text-[#111]/50">
              EDUCATION
            </p>
            <h2 className="font-serif-sc text-4xl font-black tracking-tight text-[#111] md:text-5xl">
              教育<span className="marker">经历</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#111]/50">
            金融学的理性训练 × 管理学的系统思维——构成了我理解商业与组织的底座。
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-2 md:gap-8">
          {EDUCATION.map((e, i) => (
            <div
              key={e.school}
              className={`reveal reveal-delay-${i + 1} ${e.rotate} transition-transform duration-300 hover:rotate-0`}
            >
              <div className="brutal overflow-hidden rounded-3xl bg-white">
                <div className="overflow-hidden border-b-[1.5px] border-[#111]">
                  <img
                    src={`${import.meta.env.BASE_URL}${e.img}`}
                    alt={e.school}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-7">
                  <span className="font-mono-tech inline-block rounded-full border-[1.5px] border-[#111] bg-[#FFD21F] px-3 py-1 text-xs font-bold">
                    {e.period}
                  </span>
                  <h3 className="font-serif-sc mt-4 text-2xl font-black text-[#111]">
                    {e.school}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#111]/70">{e.degree}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#111]/50">{e.note}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { Briefcase, Landmark, Rocket } from 'lucide-react'

const TIMELINE = [
  {
    icon: Landmark,
    period: '2014 — 2018',
    org: '上海浦东发展银行 · 合肥分行',
    role: '综合柜员 → 大堂经理 → 理财经理',
    points: [
      '服务个人及高净值客户，负责理财产品推荐与销售',
      '获 2016 年度「铜陵市青年岗位能手」称号',
    ],
  },
  {
    icon: Briefcase,
    period: '2019 — 2026',
    org: '安徽省安策智库咨询有限公司',
    role: '产品代表 → 蚌埠分公司总经理 → 管理咨询事业部副总',
    points: [
      '组织参与省级及近 10 个市县区营商环境评价项目',
      '开拓蚌埠市场，2021 年区域业绩突破 1000 万',
      '牵头成立产业发展服务中心，服务科创企业与大中型制造业',
      '协同多部门推动「筑梦江淮人才九条」政策出台',
    ],
  },
  {
    icon: Rocket,
    period: '2026 — 至今',
    org: '合肥小满智媒科技有限公司',
    role: '创始人 · 一人公司（OPC）创业者',
    points: [
      '交付政府 / 国企 / 律所 AI 培训与赋能落地方案',
      '独立开发提词器、AI 销售助理、个人 AI 工作台等工具',
      '搭建「第二大脑」：WorkBuddy + Obsidian + MCP 自动化工作流',
    ],
    current: true,
  },
]

export default function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="reveal mb-16">
          <p className="font-mono-tech mb-3 text-xs font-medium tracking-[0.35em] text-[#111]/50">
            JOURNEY
          </p>
          <h2 className="font-serif-sc text-4xl font-black tracking-tight text-[#111] md:text-5xl">
            职业<span className="marker">经历</span>
          </h2>
          <p className="mt-4 max-w-xl text-[#111]/50">
            从银行柜台到咨询副总，再到 AI 创业者——每一次转身，都离「放大个体价值」更近一步。
          </p>
        </div>

        <div className="relative space-y-10 before:absolute before:bottom-6 before:left-[22px] before:top-2 before:w-[2px] before:bg-[#111]/15 md:before:left-[27px]">
          {TIMELINE.map((t, i) => (
            <div key={t.org} className={`reveal reveal-delay-${i + 1} relative pl-16 md:pl-20`}>
              {/* 节点 */}
              <div
                className={`absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-[#111] md:h-14 md:w-14 ${
                  t.current
                    ? 'bg-[#FFD21F] text-[#111] shadow-[3px_3px_0_#111]'
                    : 'bg-white text-[#111]/70 shadow-[3px_3px_0_#111]/20'
                }`}
              >
                <t.icon className="h-5 w-5 md:h-6 md:w-6" />
              </div>

              <div className="brutal rounded-2xl bg-white p-7 md:p-8">
                <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="font-mono-tech rounded-full border-[1.5px] border-[#111] bg-[#FFF3C4] px-3 py-1 text-xs font-bold text-[#111]">
                    {t.period}
                  </span>
                  {t.current && (
                    <span className="font-mono-tech text-[10px] font-bold tracking-[0.3em] text-[#111]">
                      ● NOW
                    </span>
                  )}
                </div>
                <h3 className="font-serif-sc text-xl font-black text-[#111] md:text-2xl">
                  {t.org}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#111]/50">{t.role}</p>
                <ul className="mt-5 space-y-2.5">
                  {t.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-sm leading-relaxed text-[#111]/65">
                      <span className="mt-[7px] h-2 w-2 shrink-0 rounded-sm border border-[#111] bg-[#FFD21F]" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

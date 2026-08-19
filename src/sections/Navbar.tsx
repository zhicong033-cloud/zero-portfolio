import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  { label: '首页', href: '#home' },
  { label: '关于我', href: '#about' },
  { label: '教育经历', href: '#education' },
  { label: '职业经历', href: '#experience' },
  { label: '我的文章', href: '#writings' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    if (isHome) {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/')
      setTimeout(() => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }), 120)
    }
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b-[1.5px] border-[#111] bg-[#FFFDF6]/90 backdrop-blur-md transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 lg:px-8">
        <button onClick={() => go('#home')} className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border-[1.5px] border-[#111] bg-[#FFD21F] font-mono-tech text-sm font-bold">
            Z
          </span>
          <span className="font-mono-tech text-lg font-bold tracking-tight text-[#111]">
            ZeroZhu
          </span>
        </button>

        {/* 桌面端导航 */}
        <div className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.href}
              onClick={() => go(item.href)}
              className="text-sm font-medium text-[#111]/60 transition-colors hover:text-[#111]"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => go('#contact')}
            className="rounded-full border-[1.5px] border-[#111] bg-[#FFD21F] px-5 py-2 text-sm font-bold text-[#111] shadow-[3px_3px_0_#111] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#111] active:translate-y-0 active:shadow-[2px_2px_0_#111]"
          >
            联系我 ⚡
          </button>
        </div>

        {/* 移动端菜单按钮 */}
        <button
          className="text-[#111] md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="菜单"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* 移动端抽屉 */}
      {open && (
        <div className="border-t-[1.5px] border-[#111] bg-[#FFFDF6] md:hidden">
          <div className="flex flex-col gap-1 px-6 py-4">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                onClick={() => go(item.href)}
                className="rounded-lg px-3 py-3 text-left text-sm font-medium text-[#111]/70 hover:bg-[#FFD21F]/30"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => go('#contact')}
              className="mt-2 rounded-full border-[1.5px] border-[#111] bg-[#FFD21F] px-5 py-2.5 text-sm font-bold"
            >
              联系我 ⚡
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

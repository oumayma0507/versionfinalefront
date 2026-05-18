'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Languages, Menu, Moon, Sun, X } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import { appBadgeCtaClass } from '@/components/ui/badge'

export function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const { lang, t, toggleLang } = useLanguage()

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('payload-theme')
    const htmlTheme = document.documentElement.getAttribute('data-theme')
    const initialTheme = savedTheme === 'dark' || htmlTheme === 'dark' ? 'dark' : 'light'
    setTheme(initialTheme)
    document.documentElement.setAttribute('data-theme', initialTheme)
  }, [])

  const navLinks = [
    { label: t.navbar.accueil, href: '/' },
    { label: t.navbar.fonctionnalites, href: '/fonctionnalites' },
    { label: t.navbar.aPropos, href: '/a-propos' },
    { label: t.navbar.contact, href: '/contact' },
  ]

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(nextTheme)
    document.documentElement.setAttribute('data-theme', nextTheme)
    window.localStorage.setItem('payload-theme', nextTheme)
  }

  return (
    <nav className="sticky top-0 z-[100] border-b border-[rgba(137,94,248,0.10)] bg-[rgba(246,240,255,0.82)] backdrop-blur-[18px]">
      <div className="relative mx-auto flex h-[70px] w-full max-w-none items-center justify-between px-5 lg:px-14">
        <Link href="/" className="flex flex-col lg:translate-x-4" onClick={() => setOpen(false)}>
          <span className="bg-gradient-to-r from-[#895EF8] to-[#A987FF] bg-clip-text font-[family-name:var(--font-zain)] text-[19px] font-bold leading-none text-transparent">
            Mindly
          </span>
          <span className="mt-0.5 text-[9px] font-bold uppercase tracking-widest text-[#8D82AA]">
            {lang === 'fr' ? 'Bien-etre & IA' : 'Wellness & AI'}
          </span>
        </Link>

        <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-4 md:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`group relative rounded-[var(--mindly-radius-md)] px-4 py-2 text-[14.5px] font-bold transition-all duration-200 ${
                  active
                    ? 'border border-transparent bg-white text-[#895EF8] shadow-[0_8px_22px_rgba(137,94,248,0.12)]'
                    : 'border border-transparent text-[#8D82AA] hover:bg-[rgba(137,94,248,0.09)] hover:text-[#895EF8]'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-[8px] left-1/2 h-[2.5px] w-[22px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#895EF8] to-[#A987FF] transition-opacity duration-200 ${
                    active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}
                />
              </Link>
            )
          })}

        </div>

        <div className="absolute right-8 top-1/2 hidden -translate-y-1/2 items-center gap-8 md:flex lg:right-10">
          <Link
            href="/se-connecter"
            className={`${appBadgeCtaClass} !min-h-[38px] !min-w-[145px] !w-[145px] px-3 py-1.5 text-[14px]`}
          >
            <span className="relative z-10">{t.navbar.login}</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className="flex h-9 items-center gap-1 rounded-full border border-[rgba(137,94,248,0.18)] bg-white/60 px-3 text-xs font-bold text-[#895EF8] transition hover:bg-white"
              aria-label={lang === 'fr' ? 'Changer la langue' : 'Change language'}
              title={t.navbar.switchLang}
            >
              <Languages className="h-4 w-4" />
              <span>{lang.toUpperCase()}</span>
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(137,94,248,0.18)] bg-white/60 text-[#895EF8] transition hover:bg-white"
              aria-label={
                lang === 'fr'
                  ? theme === 'light'
                    ? 'Activer le mode sombre'
                    : 'Activer le mode clair'
                  : theme === 'light'
                    ? 'Enable dark mode'
                    : 'Enable light mode'
              }
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <button
          type="button"
          className="flex items-center justify-center rounded-xl border border-[rgba(137,94,248,0.18)] bg-white/60 p-2 text-[#895EF8] transition hover:bg-white md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={lang === 'fr' ? 'Menu' : 'Menu'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[rgba(137,94,248,0.10)] bg-[#F8F5FF]/95 px-5 pb-5 pt-3 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm font-bold transition ${
                    active
                      ? 'bg-[#895EF8]/10 text-[#895EF8]'
                      : 'text-[#8D82AA] hover:bg-[#895EF8]/10 hover:text-[#895EF8]'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}

            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={toggleLang}
                className="flex items-center justify-center gap-2 rounded-xl border border-[rgba(137,94,248,0.18)] bg-white/70 px-4 py-3 text-sm font-bold text-[#895EF8]"
                aria-label={lang === 'fr' ? 'Changer la langue' : 'Change language'}
              >
                <Languages className="h-4 w-4" />
                <span>{lang.toUpperCase()}</span>
              </button>
              <button
                type="button"
                onClick={toggleTheme}
                className="flex items-center justify-center gap-2 rounded-xl border border-[rgba(137,94,248,0.18)] bg-white/70 px-4 py-3 text-sm font-bold text-[#895EF8]"
              >
                {theme === 'light' ? (
                  <>
                    <Moon className="h-4 w-4" />
                    <span>{lang === 'fr' ? 'Sombre' : 'Dark'}</span>
                  </>
                ) : (
                  <>
                    <Sun className="h-4 w-4" />
                    <span>{lang === 'fr' ? 'Clair' : 'Light'}</span>
                  </>
                )}
              </button>
            </div>

            <Link
              href="/se-connecter"
              onClick={() => setOpen(false)}
              className={`${appBadgeCtaClass} mt-2 min-w-0`}
            >
              {t.navbar.login}
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}

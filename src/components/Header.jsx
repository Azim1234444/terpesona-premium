import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { BRAND } from '../data/products'
import { BagIcon, CloseIcon, SearchIcon } from './Icons'

const NAV_LINKS = [
  { id: 'utama', label: 'Utama', href: '#utama' },
  { id: 'pilihan-set', label: 'Pilihan Set', href: '#pilihan-set' },
  { id: 'tentang-kami', label: 'Tentang Kami', href: '#tentang-kami' },
  { id: 'koleksi', label: 'Koleksi', href: '#koleksi' },
  { id: 'pakej-majlis', label: 'Pakej & Tempah', href: '#pakej-majlis' },
]

export default function Header({
  activeSection,
  onOpenSearch,
  onOpenCart,
  cartCount,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (!mobileMenuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [mobileMenuOpen])

  const mobileDrawer =
    typeof document !== 'undefined'
      ? createPortal(
          <AnimatePresence>
            {mobileMenuOpen && (
              <div
                id="navigasi-mudah-alih"
                role="dialog"
                aria-modal="true"
                aria-label="Menu navigasi"
                className="fixed inset-0 z-[60] flex md:hidden"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="fixed inset-0 bg-[#111111]/60"
                />
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '-100%' }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 flex h-[100dvh] w-[82%] max-w-xs flex-col justify-between overflow-y-auto bg-[#F6F4F5] p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[#111111]/12 pb-4">
                      <div>
                        <span className="block font-[family-name:var(--font-wordmark)] text-lg leading-none font-black tracking-[0.06em] text-[#7E2B41]">
                          {BRAND.shortMark}
                        </span>
                        <span className="mt-0.5 block text-[10px] font-bold tracking-[0.22em] text-[#4B4347] uppercase">
                          Premium
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setMobileMenuOpen(false)}
                        aria-label="Tutup menu"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#111111]/15 bg-white text-[#111111] active:scale-95 hover:bg-[#F8E5EA]"
                      >
                        <CloseIcon className="h-5 w-5" />
                      </button>
                    </div>

                    <nav aria-label="Navigasi mudah alih" className="mt-6">
                      <ul className="flex flex-col gap-2">
                        {NAV_LINKS.map((link) => {
                          const isActive = activeSection === link.id
                          return (
                            <li key={link.id}>
                              <a
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`flex min-h-[50px] items-center justify-between rounded-xl px-4 text-base font-semibold transition-colors active:scale-[0.99] ${
                                  isActive
                                    ? 'bg-[#7E2B41] text-white'
                                    : 'text-[#111111] hover:bg-[#F8E5EA] hover:text-[#5C1F30]'
                                }`}
                              >
                                <span>{link.label}</span>
                                {isActive && (
                                  <span className="text-xs font-medium text-[#F8E5EA]">
                                    Semasa
                                  </span>
                                )}
                              </a>
                            </li>
                          )
                        })}
                      </ul>
                    </nav>
                  </div>

                  <div className="mt-8 border-t border-[#111111]/12 pt-5 text-sm text-[#4B4347]">
                    <p className="font-bold text-[#111111]">{BRAND.name}</p>
                    <p className="mt-0.5 text-xs text-[#4B4347]">
                      {BRAND.email}
                    </p>
                    <a
                      href={`tel:${BRAND.phoneDisplay.replace(/\s+/g, '')}`}
                      className="mt-1 inline-flex min-h-[44px] items-center font-bold text-[#7E2B41] underline underline-offset-4"
                    >
                      {BRAND.phoneDisplay}
                    </a>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )
      : null

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[#111111]/8 bg-[#F6F4F5]/95 backdrop-blur-sm md:relative md:border-b-0 md:bg-transparent md:backdrop-blur-none">
        <a
          href="#kandungan-utama"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#111111] focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Langkau ke kandungan utama
        </a>

        <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 py-2.5 sm:px-8 md:flex md:items-start md:justify-between md:pt-7 md:pb-1">
          {/* Mobile labeled Menu button */}
          <div className="flex shrink-0 items-center justify-self-start md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-controls="navigasi-mudah-alih"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#111111]/20 bg-white px-3 text-xs font-semibold text-[#111111] transition-colors active:scale-[0.97] hover:border-[#7E2B41] hover:text-[#7E2B41]"
            >
              <span className="flex flex-col gap-1" aria-hidden="true">
                <span className="block h-[1.5px] w-3.5 bg-current" />
                <span className="block h-[1.5px] w-2.5 bg-current" />
              </span>
              <span>Menu</span>
            </button>
          </div>

          {/* Desktop stacked vertical editorial navigation */}
          <nav aria-label="Navigasi utama" className="hidden md:block">
            <ul className="flex flex-col gap-0">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={`inline-flex min-h-[28px] items-center gap-2 text-[13px] tracking-tight transition-colors ${
                        isActive
                          ? 'font-bold text-[#111111]'
                          : 'font-medium text-[#4B4347] hover:text-[#7E2B41]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span
                          className="inline-block h-1.5 w-1.5 rounded-full bg-[#7E2B41]"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Centered editorial wordmark */}
          <div className="flex min-w-0 flex-col items-center justify-self-center text-center">
            <a
              href="#utama"
              className="inline-flex min-h-[44px] flex-col items-center justify-center px-1 sm:px-2"
            >
              <span className="font-[family-name:var(--font-wordmark)] text-[17px] leading-none font-black tracking-[0.05em] text-[#7E2B41] sm:text-2xl sm:tracking-[0.06em]">
                {BRAND.shortMark}
              </span>
              <span className="mt-0.5 text-[9px] font-bold tracking-[0.22em] text-[#4B4347] uppercase sm:text-[10px]">
                Premium
              </span>
            </a>
          </div>

          {/* Right utility actions */}
          <div className="flex shrink-0 items-center justify-end justify-self-end gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Cari set hadiah Terpesona Premium"
              className="hidden h-[44px] w-[44px] items-center justify-center gap-2 rounded-full border border-[#111111]/15 bg-white text-xs font-semibold text-[#111111] transition-colors active:scale-[0.97] hover:border-[#7E2B41] hover:text-[#7E2B41] md:inline-flex lg:w-auto lg:px-3.5"
            >
              <SearchIcon className="h-4 w-4" />
              <span className="hidden lg:inline">Cari</span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Buka bakul pesanan (${cartCount} kotak)`}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#7E2B41] px-3 text-xs font-semibold text-white transition-colors active:scale-[0.97] hover:bg-[#621E30] sm:gap-2 sm:px-4"
            >
              <BagIcon className="h-4 w-4" />
              <span className="hidden sm:inline">Bakul</span>
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#F8E5EA] px-1.5 text-[11px] font-extrabold text-[#5C1F30]">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {mobileDrawer}
    </>
  )
}

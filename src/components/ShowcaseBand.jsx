import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { PRODUCTS } from '../data/products'
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, PlusIcon } from './Icons'

const TABS = [
  { id: 'edisi-eksklusif', label: 'Edisi Eksklusif' },
  { id: 'semua', label: 'PILIHAN SET' },
  { id: 'bawah-rm40', label: 'Bawah RM40' },
]

function useVisibleCards() {
  const [count, setCount] = useState(3)

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth < 680) {
        setCount(1)
      } else if (window.innerWidth < 1024) {
        setCount(2)
      } else {
        setCount(3)
      }
    }
    updateCount()
    window.addEventListener('resize', updateCount)
    return () => window.removeEventListener('resize', updateCount)
  }, [])

  return count
}

export default function ShowcaseBand({ onSelectProduct, onAddToCart }) {
  const prefersReducedMotion = useReducedMotion()
  const visibleCount = useVisibleCards()
  const [activeTab, setActiveTab] = useState('semua')
  const [startIndex, setStartIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [autoSlide, setAutoSlide] = useState(false)
  const [recentlyAddedId, setRecentlyAddedId] = useState(null)

  const filteredProducts = PRODUCTS.filter((product) =>
    product.carouselTabs.includes(activeTab)
  )

  const total = filteredProducts.length

  useEffect(() => {
    if (!autoSlide || prefersReducedMotion || total <= visibleCount) return
    const timer = window.setInterval(() => {
      setDirection(1)
      setStartIndex((prev) => (prev + 1) % total)
    }, 3600)
    return () => window.clearInterval(timer)
  }, [autoSlide, prefersReducedMotion, total, visibleCount])

  const handleTabChange = (tabId) => {
    setActiveTab(tabId)
    setStartIndex(0)
    setDirection(1)
  }

  const handleNext = () => {
    if (total <= visibleCount) return
    setDirection(1)
    setStartIndex((prev) => (prev + 1) % total)
  }

  const handlePrev = () => {
    if (total <= visibleCount) return
    setDirection(-1)
    setStartIndex((prev) => (prev - 1 + total) % total)
  }

  const handleSwipeEnd = (_event, info) => {
    if (visibleCount > 1 || total <= 1) return
    if (info.offset.x < -45 || info.velocity.x < -300) {
      handleNext()
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      handlePrev()
    }
  }

  const handleQuickAdd = (product) => {
    onAddToCart(product, 1, '')
    setRecentlyAddedId(product.id)
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr))
    }, 1400)
  }

  const displayedProducts = []
  const displayLimit = Math.min(visibleCount, total)
  for (let i = 0; i < displayLimit; i += 1) {
    displayedProducts.push(filteredProducts[(startIndex + i) % total])
  }

  return (
    <section
      id="pilihan-set"
      aria-labelledby="pilihan-set-heading"
      className="relative bg-[#DC869B] py-12 text-[#1E0B10] sm:py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <h2 id="pilihan-set-heading" className="sr-only">
          Pilihan Set Hadiah Terpesona Premium
        </h2>

        {/* Dreamy HUSH dusty-rose 3-tab selector */}
        <div
          role="tablist"
          aria-label="Kategori pilihan set hadiah"
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-6 md:gap-10"
        >
          {TABS.map((tab) => {
            const isSelected = activeTab === tab.id
            const isMainTab = tab.id === 'semua'
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls="panel-pilihan-set"
                onClick={() => handleTabChange(tab.id)}
                className={`focus-on-rose min-h-[44px] rounded-full px-4 py-2 transition-colors active:scale-95 ${
                  isMainTab
                    ? 'font-[family-name:var(--font-display)] text-base font-extrabold tracking-[0.04em] sm:text-2xl'
                    : 'text-sm font-semibold sm:text-base'
                } ${
                  isSelected
                    ? 'bg-[#7E2B41] text-white'
                    : 'text-[#4A1523] hover:bg-[#E8A2B4] hover:text-[#1E0B10]'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Carousel stage: full-width touch-swipe card on mobile (<sm), side arrows on tablet/desktop (sm+) */}
        <div
          id="panel-pilihan-set"
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
          className="relative mt-8 flex items-center gap-0 sm:mt-11 sm:gap-5"
        >
          {/* Desktop/Tablet left arrow */}
          <button
            type="button"
            onClick={handlePrev}
            disabled={total <= visibleCount}
            aria-label="Lihat set sebelumnya"
            className="focus-on-rose hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#7E2B41] text-white transition-colors hover:bg-[#1E0B10] disabled:cursor-not-allowed disabled:opacity-40 sm:inline-flex"
          >
            <ArrowLeftIcon className="h-4 w-4" />
          </button>

          <div className="w-full overflow-hidden py-1">
            <AnimatePresence mode="popLayout" initial={false} custom={direction}>
              <motion.div
                key={`${activeTab}-${startIndex}-${visibleCount}`}
                custom={direction}
                drag={visibleCount === 1 && total > 1 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.22}
                onDragEnd={handleSwipeEnd}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: direction > 0 ? 54 : -54 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction > 0 ? -54 : 54 }
                }
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 28,
                }}
                className="mx-auto grid max-w-sm grid-cols-1 gap-5 sm:max-w-none sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
              >
                {displayedProducts.map((product) => {
                  const isAdded = recentlyAddedId === product.id
                  return (
                    <article
                      key={product.id}
                      className="rose-arch-card group flex flex-col items-center bg-[#E8A2B4] px-5 pt-7 pb-6 ring-1 ring-[#1E0B10]/10 transition-colors hover:bg-[#EEB0C0]"
                    >
                      <span className="inline-flex items-center rounded-full bg-[#F8E5EA] px-3.5 py-1 text-xs font-bold tracking-wide text-[#5C1F30]">
                        {product.edition}
                      </span>

                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        aria-label={`Lihat butiran penuh ${product.name}`}
                        className="focus-on-rose mt-4 w-full overflow-hidden rounded-t-[130px] rounded-b-2xl bg-white p-1.5 shadow-sm active:scale-[0.99]"
                      >
                        <div className="aspect-square w-full overflow-hidden rounded-t-[124px] rounded-b-xl bg-[#F6F4F5]">
                          <img
                            src={product.image}
                            alt={product.imageAlt}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                          />
                        </div>
                      </button>

                      <div className="mt-4 flex w-full flex-col gap-3">
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#1E0B10]">
                            {product.name}
                          </h3>
                          <p className="shrink-0 text-base font-extrabold tabular-nums text-[#3D101D]">
                            {product.priceFormatted}
                          </p>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            className="focus-on-rose inline-flex min-h-[46px] flex-1 items-center justify-center rounded-full bg-white px-4 text-sm font-bold text-[#111111] transition-colors active:scale-[0.98] hover:bg-[#1E0B10] hover:text-white sm:min-h-[44px] sm:text-xs"
                          >
                            Lihat Isi Set
                          </button>

                          <button
                            type="button"
                            onClick={() => handleQuickAdd(product)}
                            aria-label={`Tambah ${product.name} ke bakul pesanan`}
                            className="focus-on-rose inline-flex min-h-[46px] shrink-0 items-center justify-center gap-1 rounded-full bg-[#7E2B41] px-4 text-sm font-bold text-white transition-colors active:scale-[0.98] hover:bg-[#1E0B10] sm:min-h-[44px] sm:px-3.5 sm:text-xs"
                          >
                            {isAdded ? (
                              <>
                                <CheckIcon className="h-3.5 w-3.5" />
                                <span>Ditambah</span>
                              </>
                            ) : (
                              <>
                                <PlusIcon className="h-3.5 w-3.5" />
                                <span>Bakul</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </article>
                  )
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Desktop/Tablet right arrow */}
          <button
            type="button"
            onClick={handleNext}
            disabled={total <= visibleCount}
            aria-label="Lihat set seterusnya"
            className="focus-on-rose hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#7E2B41] text-white transition-colors hover:bg-[#1E0B10] disabled:cursor-not-allowed disabled:opacity-40 sm:inline-flex"
          >
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        </div>

        {/* Mobile thumb-zone prev/next arrows + clickable pagination dots (zero card squeeze!) */}
        {total > 1 && (
          <div className="mt-5 flex items-center justify-center gap-4 sm:hidden">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Set sebelumnya"
              className="focus-on-rose inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#7E2B41] text-white active:scale-95"
            >
              <ArrowLeftIcon className="h-4 w-4" />
            </button>

            <div
              className="flex items-center gap-1.5"
              role="group"
              aria-label="Pilih slaid set hadiah"
            >
              {filteredProducts.map((p, idx) => {
                const active = idx === startIndex
                return (
                  <button
                    key={p.id}
                    type="button"
                    aria-label={`Pergi ke ${p.name}`}
                    aria-current={active ? 'true' : undefined}
                    onClick={() => {
                      setDirection(idx >= startIndex ? 1 : -1)
                      setStartIndex(idx)
                    }}
                    className="focus-on-rose inline-flex h-8 w-5 items-center justify-center"
                  >
                    <span
                      className={`block rounded-full transition-all ${
                        active
                          ? 'h-2.5 w-5 bg-[#7E2B41]'
                          : 'h-2 w-2 bg-[#4A1523]/45'
                      }`}
                    />
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Set seterusnya"
              className="focus-on-rose inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#7E2B41] text-white active:scale-95"
            >
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Footer controls */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-[#1E0B10] sm:mt-7">
          <span>
            {visibleCount === 1
              ? `Set ${startIndex + 1} daripada ${total} (Leret kiri/kanan)`
              : `Memaparkan ${displayLimit} daripada ${total} set`}
          </span>
          <span aria-hidden="true">|</span>
          {!prefersReducedMotion && total > visibleCount && (
            <>
              <button
                type="button"
                onClick={() => setAutoSlide((v) => !v)}
                aria-pressed={autoSlide}
                className={`focus-on-rose inline-flex min-h-[44px] items-center rounded-full px-3.5 text-xs font-bold transition-colors active:scale-95 ${
                  autoSlide
                    ? 'bg-[#7E2B41] text-white'
                    : 'bg-[#F8E5EA] text-[#5C1F30] hover:bg-white'
                }`}
              >
                {autoSlide ? 'Hentikan Auto-Luncur' : 'Main Auto-Luncur'}
              </button>
              <span aria-hidden="true" className="hidden sm:inline">
                |
              </span>
            </>
          )}
          <a
            href="#koleksi"
            className="focus-on-rose inline-flex min-h-[44px] items-center font-bold text-[#1E0B10] underline underline-offset-4 hover:text-[#4A1523]"
          >
            Lihat semua 7 set
          </a>
        </div>
      </div>
    </section>
  )
}

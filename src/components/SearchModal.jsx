import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PRODUCTS } from '../data/products'
import { CloseIcon, SearchIcon } from './Icons'

const QUICK_TERMS = ['Pelikat', 'Telekung', 'Tasbih', 'Raudhah', 'Handsock']

export default function SearchModal({ open, onClose, onSelectProduct }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (!open) return
    setQuery('')
    window.setTimeout(() => inputRef.current?.focus(), 60)

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  if (!open) return null

  const normalized = query.trim().toLowerCase()
  const matches = normalized
    ? PRODUCTS.filter((product) => {
        const haystack = [
          product.name,
          product.edition,
          product.priceFormatted,
          product.summary,
          ...product.items,
        ]
          .join(' ')
          .toLowerCase()
        return haystack.includes(normalized)
      })
    : PRODUCTS

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Cari set hadiah Terpesona Premium"
        className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-12 sm:p-6 sm:pt-20"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#111111]/60"
        />

        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
        >
          {/* Search input header */}
          <div className="flex items-center gap-3 border-b border-[#111111]/10 px-4 py-3 sm:px-5">
            <SearchIcon className="h-5 w-5 shrink-0 text-[#4B4347]" />
            <label htmlFor="carian-set-input" className="sr-only">
              Cari nama set atau isi kotak
            </label>
            <input
              ref={inputRef}
              id="carian-set-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari set, contoh: Pelikat, Telekung, Raudhah, RM29..."
              className="min-h-[44px] w-full bg-transparent text-base text-[#111111] placeholder:text-[#4B4347]/70 focus:outline-none"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup carian"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#111111]/15 text-[#111111] hover:bg-[#F6F4F5]"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          {/* Quick term chips (44px mobile tap targets + horizontal scroll on narrow screens) */}
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto border-b border-[#111111]/10 bg-[#F6F4F5] px-4 py-2.5 sm:flex-wrap sm:px-5">
            <span className="shrink-0 text-xs font-semibold text-[#4B4347]">
              Pantas:
            </span>
            {QUICK_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="min-h-[44px] shrink-0 rounded-full border border-[#111111]/15 bg-white px-4 text-xs font-semibold text-[#111111] transition-colors active:scale-95 hover:border-[#7E2B41] hover:text-[#7E2B41]"
              >
                {term}
              </button>
            ))}
          </div>

          {/* Results or honest Empty State (R-27) */}
          <div className="max-h-[55dvh] overflow-y-auto p-4 sm:p-5">
            {matches.length === 0 ? (
              <div className="py-10 text-center">
                <p className="font-[family-name:var(--font-display)] text-lg font-bold text-[#111111]">
                  Tiada set hadiah sepadan dengan &ldquo;{query}&rdquo;
                </p>
                <p className="mt-1.5 text-sm text-[#4B4347]">
                  Cuba cari mengikut nama isi seperti Pelikat, Sejadah,
                  Telekung, Handsock, atau Raudhah.
                </p>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-[#873247] px-5 text-sm font-semibold text-white hover:bg-[#6E2638]"
                >
                  Padam Carian
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-[#111111]/10">
                {matches.map((product) => (
                  <li key={product.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onClose()
                        onSelectProduct(product)
                      }}
                      className="flex w-full items-center gap-4 rounded-xl px-2 py-3 text-left transition-colors hover:bg-[#F6F4F5]"
                    >
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        className="h-16 w-16 shrink-0 rounded-lg border border-[#111111]/10 object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-[family-name:var(--font-display)] text-base font-bold text-[#111111]">
                            {product.name}
                          </span>
                          <span className="shrink-0 text-sm font-extrabold text-[#7E2B41]">
                            {product.priceFormatted}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-[#4B4347]">
                          {product.summary}
                        </p>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}

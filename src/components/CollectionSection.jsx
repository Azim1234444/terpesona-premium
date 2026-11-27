import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { PRODUCTS } from '../data/products'
import { CheckIcon, PlusIcon } from './Icons'

const CATEGORY_FILTERS = [
  { id: 'semua', label: 'Semua Set (7)' },
  { id: 'ibadah', label: 'Set Ibadah & Pelikat' },
  { id: 'muslimah', label: 'Set Muslimah' },
  { id: 'cenderahati', label: 'Cenderahati & Travel' },
]

export default function CollectionSection({ onSelectProduct, onAddToCart }) {
  const prefersReducedMotion = useReducedMotion()
  const [selectedCategory, setSelectedCategory] = useState('semua')
  const [sortBy, setSortBy] = useState('price-desc')
  const [addedId, setAddedId] = useState(null)

  const filtered = PRODUCTS.filter((product) =>
    selectedCategory === 'semua' ? true : product.category === selectedCategory
  )

  const sortedProducts = [...filtered].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price
    return b.price - a.price
  })

  const handleQuickAdd = (product) => {
    onAddToCart(product, 1, '')
    setAddedId(product.id)
    window.setTimeout(() => {
      setAddedId((curr) => (curr === product.id ? null : curr))
    }, 1400)
  }

  return (
    <section
      id="koleksi"
      aria-labelledby="koleksi-heading"
      className="bg-[#F6F4F5] pt-6 pb-14 sm:pt-8 sm:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Section header + Filter & Sort bar */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-6">
          <div>
            <h2
              id="koleksi-heading"
              className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.02em] text-[#111111] sm:text-4xl"
            >
              Koleksi kami
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#4B4347] sm:text-base">
              Kesemua 7 set hadiah sebenar Terpesona Premium. Tambah beberapa
              set berbeza ke dalam bakul atau klik mana-mana set untuk semak isi
              penuh kotak.
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-start">
            <label
              htmlFor="susun-koleksi"
              className="text-sm font-semibold text-[#111111]"
            >
              Susun:
            </label>
            <select
              id="susun-koleksi"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="h-[46px] flex-1 rounded-xl border border-[#111111]/20 bg-white px-4 py-2 text-base leading-normal font-medium text-[#111111] hover:border-[#7E2B41] sm:h-[44px] sm:flex-none sm:text-sm"
            >
              <option value="price-desc">Harga Tertinggi</option>
              <option value="price-asc">Harga Terendah</option>
            </select>
          </div>
        </div>

        {/* Category Filter Pills: clean horizontal swipe strip on mobile, wrapped row on sm+ */}
        <div
          role="group"
          aria-label="Tapis koleksi mengikut kategori"
          className="no-scrollbar -mx-4 mt-5 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mt-6 sm:flex-wrap sm:gap-2.5 sm:overflow-visible sm:px-0"
        >
          {CATEGORY_FILTERS.map((cat) => {
            const active = selectedCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`min-h-[44px] shrink-0 rounded-full px-4 text-sm font-semibold transition-colors active:scale-95 sm:px-5 ${
                  active
                    ? 'bg-[#7E2B41] text-white'
                    : 'border border-[#111111]/15 bg-white text-[#111111] hover:border-[#7E2B41] hover:text-[#7E2B41]'
                }`}
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        {/* Variable-Hierarchy Editorial Catalog Grid */}
        <div className="mt-7 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {sortedProducts.map((product, index) => {
            const isHeroFeatureCard =
              sortedProducts.length === 7 &&
              (index === 0 || index === sortedProducts.length - 1)
            const isAdded = addedId === product.id

            return (
              <motion.article
                key={product.id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : (index % 3) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group flex flex-col overflow-hidden border border-[#111111]/12 bg-white transition-colors hover:border-[#7E2B41]/55 ${
                  isHeroFeatureCard
                    ? 'sm:col-span-2 lg:col-span-2 lg:flex-row'
                    : ''
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-[#F6F4F5] ${
                    isHeroFeatureCard
                      ? 'aspect-[4/3] w-full lg:aspect-auto lg:w-1/2'
                      : 'aspect-square w-full'
                  }`}
                >
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3.5 left-3.5 inline-flex rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#5C1F30] ring-1 ring-[#5C1F30]/15">
                    {product.edition}
                  </span>
                </div>

                <div
                  className={`flex flex-1 flex-col justify-between p-6 ${
                    isHeroFeatureCard ? 'lg:w-1/2 lg:p-8' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#111111]">
                        {product.name}
                      </h3>
                      <p className="shrink-0 text-lg font-extrabold text-[#7E2B41]">
                        {product.priceFormatted}
                      </p>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#4B4347]">
                      {product.summary}
                    </p>

                    {isHeroFeatureCard && (
                      <ul className="mt-4 space-y-1.5 border-t border-[#111111]/10 pt-4 text-sm text-[#111111]">
                        {product.items.slice(0, 4).map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7E2B41]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full bg-[#111111] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#7E2B41]"
                    >
                      Lihat Isi Set
                    </button>

                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      aria-label={`Tambah ${product.name} ke bakul pesanan`}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#111111]/20 px-4 text-sm font-semibold text-[#111111] transition-colors hover:border-[#7E2B41] hover:bg-[#F8E5EA] hover:text-[#5C1F30]"
                    >
                      {isAdded ? (
                        <>
                          <CheckIcon className="h-4 w-4 text-[#7E2B41]" />
                          <span>Ditambah</span>
                        </>
                      ) : (
                        <>
                          <PlusIcon className="h-4 w-4" />
                          <span>Bakul</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

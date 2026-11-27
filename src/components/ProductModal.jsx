import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { buildWhatsAppOrderUrl } from '../data/products'
import { BagIcon, CheckIcon, CloseIcon, WhatsAppIcon } from './Icons'

export default function ProductModal({ product, onClose, onAddToCart }) {
  const [quantity, setQuantity] = useState(1)
  const [note, setNote] = useState('')
  const [copied, setCopied] = useState(false)
  const [addedToCart, setAddedToCart] = useState(false)

  useEffect(() => {
    if (!product) return
    setQuantity(1)
    setNote('')
    setCopied(false)
    setAddedToCart(false)

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [product, onClose])

  if (!product) return null

  const totalFormatted = `RM${(product.price * quantity).toFixed(2)}`

  const handleCopyDetails = async () => {
    const text = [
      `${product.name} (${product.priceFormatted})`,
      `Kuantiti: ${quantity} kotak (${totalFormatted})`,
      'Isi Kotak:',
      ...product.items.map((item) => `- ${item}`),
    ].join('\n')

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text)
      } else {
        throw new Error('Clipboard API unavailable')
      }
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = text
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      try {
        document.execCommand('copy')
        setCopied(true)
        window.setTimeout(() => setCopied(false), 2000)
      } catch {
        setCopied(false)
      }
      document.body.removeChild(textarea)
    }
  }

  const handleAddCart = () => {
    onAddToCart(product, quantity, note)
    setAddedToCart(true)
    window.setTimeout(() => setAddedToCart(false), 1800)
  }

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-product-title"
        className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#111111]/60"
        />

        {/* Mobile bottom-sheet rising cleanly from bottom; centered modal on sm+ */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:max-h-[90dvh] sm:rounded-2xl"
        >
          {/* Mobile sheet drag-handle cue + Sticky Header */}
          <div className="shrink-0 border-b border-[#111111]/10 bg-white px-4 pt-2.5 pb-3 sm:px-6 sm:py-4">
            <div
              className="mx-auto mb-2.5 h-1.5 w-11 rounded-full bg-[#111111]/15 sm:hidden"
              aria-hidden="true"
            />
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex rounded-full bg-[#F8E5EA] px-3.5 py-1 text-xs font-bold text-[#5C1F30]">
                {product.edition}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup butiran set"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#111111]/15 text-[#111111] transition-colors active:scale-95 hover:bg-[#F6F4F5]"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Scrollable middle body */}
          <div className="flex-1 overflow-y-auto px-4 py-4 sm:p-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
              <div className="md:col-span-6">
                <div className="overflow-hidden rounded-xl border border-[#111111]/10 bg-[#F6F4F5]">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    className="aspect-square w-full object-cover"
                  />
                </div>
                <p className="mt-2 text-xs font-medium text-[#4B4347]">
                  {product.boxNote}
                </p>
              </div>

              <div className="flex flex-col justify-between md:col-span-6">
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h2
                      id="modal-product-title"
                      className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#111111]"
                    >
                      {product.name}
                    </h2>
                    <p className="shrink-0 text-xl font-extrabold tabular-nums text-[#7E2B41] sm:text-2xl">
                      {product.priceFormatted}
                    </p>
                  </div>

                  <h3 className="mt-4 text-xs font-bold tracking-[0.12em] text-[#4B4347] uppercase">
                    Isi Lengkap Dalam Kotak
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm text-[#111111]">
                    {product.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#7E2B41]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 space-y-3 border-t border-[#111111]/10 pt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-[#111111]">
                        Kuantiti
                      </span>
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                          aria-label="Kurangkan kuantiti"
                          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#111111]/20 text-base font-bold text-[#111111] active:scale-95 hover:border-[#7E2B41]"
                        >
                          -
                        </button>
                        <span className="w-8 text-center text-base font-bold tabular-nums text-[#111111]">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQuantity((q) => q + 1)}
                          aria-label="Tambah kuantiti"
                          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#111111]/20 text-base font-bold text-[#111111] active:scale-95 hover:border-[#7E2B41]"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="modal-nota-ucapan"
                        className="block text-xs font-semibold text-[#4B4347]"
                      >
                        Nota kad ucapan (pilihan)
                      </label>
                      <input
                        id="modal-nota-ucapan"
                        type="text"
                        placeholder="Contoh: Selamat Hari Lahir Ibu..."
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        className="mt-1 min-h-[46px] w-full rounded-xl border border-[#111111]/20 px-3.5 text-base text-[#111111] placeholder:text-[#4B4347]/70 sm:text-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Desktop inline actions (hidden on mobile where sticky footer takes over) */}
                <div className="mt-6 hidden flex-col gap-2.5 md:flex">
                  <button
                    type="button"
                    onClick={handleAddCart}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#7E2B41]"
                  >
                    {addedToCart ? (
                      <>
                        <CheckIcon className="h-4 w-4" />
                        <span>Dimasukkan ke Bakul ({totalFormatted})</span>
                      </>
                    ) : (
                      <>
                        <BagIcon className="h-4 w-4" />
                        <span>Tambah ke Bakul ({totalFormatted})</span>
                      </>
                    )}
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={buildWhatsAppOrderUrl(product, quantity, note)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#7E2B41] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#621E30]"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>Terus ke WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyDetails}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#111111]/20 px-4 text-xs font-semibold text-[#111111] transition-colors hover:border-[#7E2B41] hover:text-[#7E2B41]"
                    >
                      {copied ? 'Butiran Set Disalin' : 'Salin Butiran Set'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sticky thumb-zone action bar on mobile/tablet so primary CTAs never require scrolling */}
          <div className="shrink-0 border-t border-[#111111]/10 bg-white px-4 pt-3 pb-[max(0.85rem,env(safe-area-inset-bottom))] md:hidden">
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={handleAddCart}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-5 text-sm font-semibold text-white transition-colors active:scale-[0.98] hover:bg-[#7E2B41]"
              >
                {addedToCart ? (
                  <>
                    <CheckIcon className="h-4 w-4" />
                    <span>Dimasukkan ke Bakul ({totalFormatted})</span>
                  </>
                ) : (
                  <>
                    <BagIcon className="h-4 w-4" />
                    <span>Tambah ke Bakul ({totalFormatted})</span>
                  </>
                )}
              </button>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={buildWhatsAppOrderUrl(product, quantity, note)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#7E2B41] px-3 text-xs font-semibold text-white active:scale-[0.98]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyDetails}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#111111]/20 px-3 text-xs font-semibold text-[#111111] active:scale-[0.98]"
                >
                  {copied ? 'Disalin!' : 'Salin Butiran'}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}

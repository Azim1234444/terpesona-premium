import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { buildCartWhatsAppUrl } from '../data/products'
import { BagIcon, CloseIcon, WhatsAppIcon } from './Icons'

export default function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}) {
  const [generalNote, setGeneralNote] = useState('')

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  if (!open) return null

  const totalBoxes = items.reduce((sum, entry) => sum + entry.quantity, 0)
  const grandTotal = items.reduce(
    (sum, entry) => sum + entry.product.price * entry.quantity,
    0
  )

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Bakul pesanan Terpesona Premium"
        className="fixed inset-0 z-50 flex justify-end"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#111111]/60"
        />

        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#111111]/10 px-5 py-4">
            <div className="flex items-center gap-2.5">
              <BagIcon className="h-5 w-5 text-[#7E2B41]" />
              <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#111111]">
                Bakul Pesanan ({totalBoxes})
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup bakul pesanan"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#111111]/15 text-[#111111] hover:bg-[#F6F4F5]"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          {/* Body: Empty state (R-27) or itemized cart list */}
          <div className="flex-1 overflow-y-auto p-5">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <p className="font-[family-name:var(--font-display)] text-xl font-bold text-[#111111]">
                  Bakul pesanan anda masih kosong
                </p>
                <p className="mt-2 max-w-xs text-sm text-[#4B4347]">
                  Pilih mana-mana daripada 7 set hadiah Terpesona Premium dan
                  tekan butang Bakul untuk menggabungkan pesanan anda di sini.
                </p>
                <a
                  href="#koleksi"
                  onClick={onClose}
                  className="mt-6 inline-flex min-h-[46px] items-center rounded-full bg-[#7E2B41] px-6 text-sm font-semibold text-white hover:bg-[#621E30]"
                >
                  Lihat Koleksi Set
                </a>
              </div>
            ) : (
              <div className="space-y-4">
                <ul className="divide-y divide-[#111111]/10">
                  {items.map((entry) => (
                    <li
                      key={entry.product.id}
                      className="flex items-start gap-3.5 py-4 first:pt-0"
                    >
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#111111]/10 bg-[#F6F4F5]">
                        <img
                          src={entry.product.image}
                          alt={entry.product.name}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-[family-name:var(--font-display)] text-sm font-bold text-[#111111]">
                            {entry.product.name}
                          </p>
                          <p className="shrink-0 text-sm font-extrabold text-[#7E2B41]">
                            RM{(entry.product.price * entry.quantity).toFixed(2)}
                          </p>
                        </div>
                        <p className="text-xs text-[#4B4347]">
                          {entry.product.priceFormatted} sekotak
                        </p>
                        {entry.note && (
                          <p className="mt-1 text-xs font-medium text-[#5C1F30]">
                            Nota: {entry.note}
                          </p>
                        )}

                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQty(entry.product.id, entry.quantity - 1)
                              }
                              aria-label={`Kurangkan kuantiti ${entry.product.name}`}
                              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#111111]/20 text-base font-bold text-[#111111] active:scale-95 hover:border-[#7E2B41]"
                            >
                              -
                            </button>
                            <span className="w-7 text-center text-base font-bold tabular-nums text-[#111111]">
                              {entry.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQty(entry.product.id, entry.quantity + 1)
                              }
                              aria-label={`Tambah kuantiti ${entry.product.name}`}
                              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#111111]/20 text-base font-bold text-[#111111] active:scale-95 hover:border-[#7E2B41]"
                            >
                              +
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemove(entry.product.id)}
                            className="inline-flex min-h-[44px] items-center px-2.5 text-xs font-semibold text-[#7E2B41] underline underline-offset-4 hover:text-[#111111]"
                          >
                            Buang
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-[#111111]/10 pt-4">
                  <label
                    htmlFor="bakul-catatan"
                    className="block text-xs font-semibold text-[#111111]"
                  >
                    Catatan tambahan / tarikh majlis (pilihan)
                  </label>
                  <textarea
                    id="bakul-catatan"
                    rows={2}
                    value={generalNote}
                    onChange={(e) => setGeneralNote(e.target.value)}
                    placeholder="Contoh: Mohon pos sebelum Jumaat, kad ucapan untuk ibu..."
                    className="mt-1.5 w-full rounded-xl border border-[#111111]/20 px-3.5 py-2.5 text-base text-[#111111] placeholder:text-[#4B4347]/70 sm:text-sm"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Sticky footer actions when cart has items (with mobile safe-area inset) */}
          {items.length > 0 && (
            <div className="border-t border-[#111111]/10 bg-[#F6F4F5] p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-semibold text-[#4B4347]">
                  Anggaran Jumlah ({totalBoxes} kotak)
                </span>
                <span className="text-2xl font-extrabold tabular-nums text-[#7E2B41]">
                  RM{grandTotal.toFixed(2)}
                </span>
              </div>

              <div className="mt-4 flex flex-col gap-2">
                <a
                  href={buildCartWhatsAppUrl(items, generalNote)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#7E2B41] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#621E30]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Hantar Semua ke WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={onClear}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#111111]/20 bg-white px-4 text-xs font-semibold text-[#111111] hover:border-[#7E2B41] hover:text-[#7E2B41]"
                >
                  Kosongkan Bakul
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  )
}

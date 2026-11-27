import { useState } from 'react'
import { BRAND, PRODUCTS, buildWhatsAppOrderUrl } from '../data/products'
import { CheckIcon, WhatsAppIcon } from './Icons'

export default function OrderSection() {
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [selectedProductId, setSelectedProductId] = useState(PRODUCTS[0].id)
  const [quantity, setQuantity] = useState(1)
  const [giftNote, setGiftNote] = useState('')

  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success
  const [submittedOrder, setSubmittedOrder] = useState(null)

  const selectedProduct =
    PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0]

  const totalAmount = (selectedProduct.price * quantity).toFixed(2)

  const validate = () => {
    const nextErrors = {}
    if (!customerName.trim() || customerName.trim().length < 2) {
      nextErrors.customerName = 'Sila masukkan nama penuh anda (sekurang-kurangnya 2 aksara).'
    }
    const cleanPhone = customerPhone.replace(/[\s-]/g, '')
    if (!cleanPhone || !/^(\+?60|0)\d{8,10}$/.test(cleanPhone)) {
      nextErrors.customerPhone =
        'Sila masukkan nombor telefon Malaysia yang sah (contoh: 012-642 5608).'
    }
    if (quantity < 1 || quantity > 200 || Number.isNaN(quantity)) {
      nextErrors.quantity = 'Kuantiti mesti antara 1 hingga 200 kotak.'
    }
    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatus('idle')
      return
    }

    setErrors({})
    setStatus('loading')

    window.setTimeout(() => {
      const orderDetails = {
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        product: selectedProduct,
        quantity,
        totalFormatted: `RM${(selectedProduct.price * quantity).toFixed(2)}`,
        giftNote: giftNote.trim(),
      }
      setSubmittedOrder(orderDetails)
      setStatus('success')
    }, 350)
  }

  const buildSubmittedWhatsAppLink = () => {
    if (!submittedOrder) return '#'
    const baseLines = [
      'Salam Terpesona Premium, berikut butiran tempahan saya:',
      `Nama: ${submittedOrder.customerName}`,
      `No. Telefon: ${submittedOrder.customerPhone}`,
      `Set Pilihan: ${submittedOrder.product.name} (${submittedOrder.product.priceFormatted})`,
      `Kuantiti: ${submittedOrder.quantity} kotak`,
      `Anggaran Jumlah: ${submittedOrder.totalFormatted}`,
    ]
    if (submittedOrder.giftNote) {
      baseLines.push(`Nota Kad Ucapan: ${submittedOrder.giftNote}`)
    }
    return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
      baseLines.join('\n')
    )}`
  }

  const buildSubmittedEmailLink = () => {
    if (!submittedOrder) return '#'
    const subject = `Tempahan ${submittedOrder.product.name} (${submittedOrder.quantity} kotak) - ${submittedOrder.customerName}`
    const body = [
      'Salam Terpesona Premium,',
      '',
      `Nama: ${submittedOrder.customerName}`,
      `No. Telefon: ${submittedOrder.customerPhone}`,
      `Set Pilihan: ${submittedOrder.product.name} (${submittedOrder.product.priceFormatted})`,
      `Kuantiti: ${submittedOrder.quantity} kotak`,
      `Anggaran Jumlah: ${submittedOrder.totalFormatted}`,
      submittedOrder.giftNote
        ? `Nota Kad Ucapan: ${submittedOrder.giftNote}`
        : 'Nota Kad Ucapan: Tiada',
    ].join('\n')
    return `mailto:${BRAND.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`
  }

  const resetForm = () => {
    setStatus('idle')
    setSubmittedOrder(null)
    setGiftNote('')
  }

  return (
    <section
      id="tempah"
      aria-labelledby="tempah-heading"
      className="border-t border-[#111111]/12 bg-white pt-12 pb-28 sm:pt-20 md:pb-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left column: Real direct contact details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.14em] text-[#873247] uppercase">
              Tempahan &amp; Pertanyaan
            </p>
            <h2
              id="tempah-heading"
              className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.02em] text-[#111111] sm:text-4xl"
            >
              Sediakan ringkasan pesanan anda dalam satu minit.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B4347]">
              Isi butiran set hadiah dan nota ucapan di sebelah. Ringkasan
              pesanan akan disusun secara automatik untuk dihantar terus ke
              WhatsApp atau emel rasmi Terpesona Premium.
            </p>

            <div className="mt-8 space-y-4 border-t border-[#111111]/10 pt-6">
              <div>
                <p className="text-xs font-bold tracking-wide text-[#4B4347] uppercase">
                  WhatsApp &amp; Telefon
                </p>
                <a
                  href={`https://wa.me/${BRAND.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex min-h-[44px] items-center gap-2 text-lg font-bold text-[#873247] underline underline-offset-4 hover:text-[#5C1F30]"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
              </div>

              <div>
                <p className="text-xs font-bold tracking-wide text-[#4B4347] uppercase">
                  Emel Rasmi
                </p>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="mt-1 inline-flex min-h-[44px] items-center text-base font-semibold text-[#111111] underline underline-offset-4 hover:text-[#873247]"
                >
                  {BRAND.email}
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Working order form with real validation error, loading, and confirmation states (R-26, R-27) */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#111111]/12 bg-[#F6F4F5] p-6 sm:p-8">
              {status === 'success' && submittedOrder ? (
                <div role="status" aria-live="polite" className="space-y-5">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#F5DCE3] px-4 py-1.5 text-sm font-bold text-[#5C1F30]">
                    <CheckIcon className="h-4 w-4" />
                    <span>Ringkasan Pesanan Sedia Dihantar</span>
                  </div>

                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#111111]">
                    Terima kasih, {submittedOrder.customerName}.
                  </h3>

                  <dl className="divide-y divide-[#111111]/10 rounded-xl border border-[#111111]/10 bg-white p-4 text-sm">
                    <div className="flex justify-between gap-4 py-2.5">
                      <dt className="text-[#4B4347]">Set Pilihan</dt>
                      <dd className="text-right font-semibold text-[#111111]">
                        {submittedOrder.product.name} (
                        {submittedOrder.product.priceFormatted})
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 py-2.5">
                      <dt className="text-[#4B4347]">Kuantiti</dt>
                      <dd className="font-semibold text-[#111111]">
                        {submittedOrder.quantity} kotak
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 py-2.5">
                      <dt className="text-[#4B4347]">Anggaran Jumlah</dt>
                      <dd className="font-extrabold text-[#873247]">
                        {submittedOrder.totalFormatted}
                      </dd>
                    </div>
                    {submittedOrder.giftNote && (
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="text-[#4B4347]">Nota Kad Ucapan</dt>
                        <dd className="max-w-xs text-right font-medium text-[#111111]">
                          {submittedOrder.giftNote}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={buildSubmittedWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#873247] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#6E2638]"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>Hantar ke WhatsApp Sekarang</span>
                    </a>

                    <a
                      href={buildSubmittedEmailLink()}
                      className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#111111]/20 bg-white px-5 text-sm font-semibold text-[#111111] transition-colors hover:border-[#873247] hover:text-[#873247]"
                    >
                      Hantar melalui Emel
                    </a>

                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex min-h-[44px] items-center px-3 text-sm font-semibold text-[#4B4347] underline underline-offset-4 hover:text-[#111111]"
                    >
                      Ubah Pesanan
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="nama-pelanggan"
                        className="block text-sm font-semibold text-[#111111]"
                      >
                        Nama Penuh
                      </label>
                      <input
                        id="nama-pelanggan"
                        type="text"
                        autoComplete="name"
                        placeholder="Nama anda"
                        value={customerName}
                        onChange={(e) => {
                          setCustomerName(e.target.value)
                          if (errors.customerName) {
                            setErrors((prev) => ({ ...prev, customerName: '' }))
                          }
                        }}
                        aria-invalid={Boolean(errors.customerName)}
                        aria-describedby={
                          errors.customerName ? 'err-nama' : undefined
                        }
                        className={`mt-1.5 min-h-[48px] w-full scroll-mb-32 rounded-xl border bg-white px-4 text-base text-[#111111] placeholder:text-[#4B4347]/70 sm:min-h-[46px] sm:text-sm ${
                          errors.customerName
                            ? 'border-[#873247] ring-1 ring-[#873247]'
                            : 'border-[#111111]/20'
                        }`}
                      />
                      {errors.customerName && (
                        <p
                          id="err-nama"
                          role="alert"
                          className="mt-1.5 text-xs font-semibold text-[#873247]"
                        >
                          {errors.customerName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="telefon-pelanggan"
                        className="block text-sm font-semibold text-[#111111]"
                      >
                        No. WhatsApp / Telefon
                      </label>
                      <input
                        id="telefon-pelanggan"
                        type="tel"
                        autoComplete="tel"
                        placeholder="012-345 6789"
                        value={customerPhone}
                        onChange={(e) => {
                          setCustomerPhone(e.target.value)
                          if (errors.customerPhone) {
                            setErrors((prev) => ({ ...prev, customerPhone: '' }))
                          }
                        }}
                        aria-invalid={Boolean(errors.customerPhone)}
                        aria-describedby={
                          errors.customerPhone ? 'err-telefon' : undefined
                        }
                        className={`mt-1.5 min-h-[48px] w-full scroll-mb-32 rounded-xl border bg-white px-4 text-base text-[#111111] placeholder:text-[#4B4347]/70 sm:min-h-[46px] sm:text-sm ${
                          errors.customerPhone
                            ? 'border-[#873247] ring-1 ring-[#873247]'
                            : 'border-[#111111]/20'
                        }`}
                      />
                      {errors.customerPhone && (
                        <p
                          id="err-telefon"
                          role="alert"
                          className="mt-1.5 text-xs font-semibold text-[#873247]"
                        >
                          {errors.customerPhone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="pilih-set"
                        className="block text-sm font-semibold text-[#111111]"
                      >
                        Pilihan Set Hadiah
                      </label>
                      <select
                        id="pilih-set"
                        value={selectedProductId}
                        onChange={(e) => setSelectedProductId(e.target.value)}
                        className="mt-1.5 h-[48px] w-full rounded-xl border border-[#111111]/20 bg-white px-4 py-2 text-base leading-normal font-medium text-[#111111] sm:h-[46px] sm:text-sm"
                      >
                        {PRODUCTS.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.name} ({item.priceFormatted})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="kuantiti-set"
                        className="block text-sm font-semibold text-[#111111]"
                      >
                        Kuantiti (kotak)
                      </label>
                      <input
                        id="kuantiti-set"
                        type="number"
                        inputMode="numeric"
                        min={1}
                        max={200}
                        value={quantity}
                        onChange={(e) =>
                          setQuantity(Number.parseInt(e.target.value || '1', 10))
                        }
                        aria-invalid={Boolean(errors.quantity)}
                        className="mt-1.5 min-h-[48px] w-full scroll-mb-32 rounded-xl border border-[#111111]/20 bg-white px-4 text-base font-semibold text-[#111111] sm:min-h-[46px] sm:text-sm"
                      />
                      {errors.quantity && (
                        <p
                          role="alert"
                          className="mt-1.5 text-xs font-semibold text-[#873247]"
                        >
                          {errors.quantity}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="nota-ucapan"
                      className="block text-sm font-semibold text-[#111111]"
                    >
                      Nota Kad Ucapan (pilihan)
                    </label>
                    <textarea
                      id="nota-ucapan"
                      rows={3}
                      placeholder="Tulis ucapan ringkas untuk disertakan bersama kotak hadiah..."
                      value={giftNote}
                      onChange={(e) => setGiftNote(e.target.value)}
                      className="mt-1.5 w-full scroll-mb-32 rounded-xl border border-[#111111]/20 bg-white px-4 py-3 text-base text-[#111111] placeholder:text-[#4B4347]/70 sm:text-sm"
                    />
                  </div>

                  <div className="flex flex-col justify-between gap-4 border-t border-[#111111]/10 pt-5 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-xs font-semibold text-[#4B4347]">
                        Anggaran Jumlah ({quantity} kotak)
                      </p>
                      <p className="text-2xl font-extrabold tabular-nums text-[#7E2B41]">
                        RM{totalAmount}
                      </p>
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#7E2B41] px-7 text-sm font-semibold text-white transition-colors active:scale-[0.98] hover:bg-[#621E30] disabled:opacity-60 sm:w-auto"
                    >
                      {status === 'loading'
                        ? 'Menyediakan ringkasan pesanan...'
                        : 'Sediakan Pesanan'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Compact single-row editorial footer structured strictly around real links (R-05) */}
      <footer className="mx-auto mt-16 max-w-6xl border-t border-[#111111]/12 px-5 pt-8 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-4 text-sm text-[#4B4347] sm:flex-row sm:items-center">
          <div>
            <span className="font-[family-name:var(--font-wordmark)] font-black tracking-[0.05em] text-[#873247]">
              {BRAND.name}
            </span>
            <span className="ml-2 text-xs text-[#4B4347]">
              Set Hadiah Bereben Malaysia
            </span>
          </div>

          <nav aria-label="Pautan kaki laman" className="flex flex-wrap gap-5">
            <a href="#utama" className="hover:text-[#873247]">
              Utama
            </a>
            <a href="#pilihan-set" className="hover:text-[#873247]">
              Pilihan Set
            </a>
            <a href="#tentang-kami" className="hover:text-[#873247]">
              Tentang Kami
            </a>
            <a href="#koleksi" className="hover:text-[#7E2B41]">
              Koleksi
            </a>
            <a href="#pakej-majlis" className="hover:text-[#7E2B41]">
              Pakej Majlis
            </a>
            <a
              href={buildWhatsAppOrderUrl(PRODUCTS[0])}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#7E2B41] hover:underline"
            >
              WhatsApp {BRAND.phoneDisplay}
            </a>
          </nav>
        </div>
      </footer>
    </section>
  )
}

import { motion, useReducedMotion } from 'framer-motion'
import { buildCorporateWhatsAppUrl } from '../data/products'
import { WhatsAppIcon } from './Icons'

export default function CorporateProcessBand() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="pakej-majlis"
      aria-labelledby="pakej-heading"
      className="border-t border-[#111111]/12 bg-[#F8EDF0] py-12 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left column: Clear ordering workflow (authentic prose, not generic 3-step template) */}
          <motion.div
            initial={
              prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-bold tracking-[0.14em] text-[#7E2B41] uppercase">
              Cara Tempahan
            </p>
            <h2
              id="pakej-heading"
              className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.02em] text-[#111111] sm:text-4xl"
            >
              Gabung beberapa set dalam satu pesanan, atau pesan untuk majlis.
            </h2>

            <ol className="mt-6 space-y-5 border-l-2 border-[#7E2B41]/30 pl-5 text-sm leading-relaxed text-[#4B4347] sm:text-base">
              <li>
                <span className="block font-bold text-[#111111]">
                  1. Pilih dan gabungkan set
                </span>
                Tambah satu atau pelbagai set (contohnya Set Pelikat bersama Set
                Telekung) ke dalam Bakul Pesanan untuk kiraan jumlah automatik.
              </li>
              <li>
                <span className="block font-bold text-[#111111]">
                  2. Sertakan nota kad ucapan
                </span>
                Tulis ucapan ringkas bagi setiap kotak atau untuk keseluruhan
                pesanan sebelum menghantar butiran.
              </li>
              <li>
                <span className="block font-bold text-[#111111]">
                  3. Pengesahan terus bersama pasukan kami
                </span>
                Hantar ringkasan terus ke WhatsApp atau emel rasmi Terpesona
                Premium untuk semakan stok semasa, bayaran, dan jadual pos.
              </li>
            </ol>
          </motion.div>

          {/* Right column: Dedicated Pakej Korporat, Kenduri & Majlis panel */}
          <motion.div
            initial={
              prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="rounded-2xl border border-[#7E2B41]/20 bg-white p-7 sm:p-9">
              <p className="text-xs font-bold tracking-[0.14em] text-[#7E2B41] uppercase">
                Tempahan Pukal &amp; Majlis
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[#111111]">
                Pakej Korporat, Hantaran &amp; Cenderahati Majlis
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4B4347] sm:text-base">
                Perlukan kuantiti banyak untuk penghargaan kakitangan, majlis
                persaraan, kenduri kesyukuran, atau cenderahati Hari Raya? Kami
                boleh menyusun gabungan set mengikut bajet setiap penerima.
              </p>

              <dl className="mt-6 divide-y divide-[#111111]/10 border-t border-b border-[#111111]/10 text-sm">
                <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-start sm:gap-5">
                  <dt className="font-semibold text-[#111111] sm:col-span-5">
                    Cenderahati &amp; Doorgift Ringkas
                  </dt>
                  <dd className="space-y-1.5 sm:col-span-7">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-[#4B4347]">Set Handsock Raya</span>
                      <span className="shrink-0 font-bold tabular-nums text-[#7E2B41]">
                        RM25.90
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-[#4B4347]">Set Travel Raudhah</span>
                      <span className="shrink-0 font-bold tabular-nums text-[#7E2B41]">
                        RM27.90
                      </span>
                    </div>
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-start sm:gap-5">
                  <dt className="font-semibold text-[#111111] sm:col-span-5">
                    Penghargaan Guru &amp; Rakan Sekerja
                  </dt>
                  <dd className="space-y-1.5 sm:col-span-7">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-[#4B4347]">Set Sejadah</span>
                      <span className="shrink-0 font-bold tabular-nums text-[#7E2B41]">
                        RM29.90
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-[#4B4347]">Set Penghargaan</span>
                      <span className="shrink-0 font-bold tabular-nums text-[#7E2B41]">
                        RM36.90
                      </span>
                    </div>
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-start sm:gap-5">
                  <dt className="font-semibold text-[#111111] sm:col-span-5">
                    Hantaran &amp; Hadiah VIP
                  </dt>
                  <dd className="space-y-1.5 sm:col-span-7">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-[#4B4347]">Set Sehati</span>
                      <span className="shrink-0 font-bold tabular-nums text-[#7E2B41]">
                        RM48.90
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-[#4B4347]">Set Telekung</span>
                      <span className="shrink-0 font-bold tabular-nums text-[#7E2B41]">
                        RM50.90
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-[#4B4347]">Set Pelikat</span>
                      <span className="shrink-0 font-bold tabular-nums text-[#7E2B41]">
                        RM55.90
                      </span>
                    </div>
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={buildCorporateWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#7E2B41] px-6 text-sm font-semibold text-white transition-colors active:scale-[0.98] hover:bg-[#621E30] sm:min-h-[46px] sm:w-auto"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Tanya Pakej Pukal di WhatsApp</span>
                </a>
                <a
                  href="#tempah"
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full border border-[#111111]/20 px-5 text-sm font-semibold text-[#111111] transition-colors active:scale-[0.98] hover:border-[#7E2B41] hover:text-[#7E2B41] sm:w-auto"
                >
                  Isi Borang Pesanan
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

import { motion, useReducedMotion } from 'framer-motion'
import { BRAND } from '../data/products'
import { ArrowRightIcon } from './Icons'

export default function EditorialAbout() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="tentang-kami"
      aria-labelledby="tentang-heading"
      className="relative overflow-x-clip bg-[#F6F4F5] py-12 sm:py-20 md:pt-24 md:pb-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Authentic brand story + paired CTA */}
          <motion.div
            initial={
              prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-bold tracking-[0.14em] text-[#7E2B41] uppercase">
              Tentang {BRAND.name}
            </p>
            <h2
              id="tentang-heading"
              className="mt-3 font-[family-name:var(--font-display)] text-3xl leading-[1.08] font-bold tracking-[-0.02em] text-[#111111] sm:text-4xl"
            >
              Setiap kotak disusun rapi, terus sedia dihadiahkan.
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#4B4347] sm:text-base">
              <p>
                Di Terpesona Premium, kami memilih sendiri setiap kelengkapan
                yang masuk ke dalam kotak hadiah: kain pelikat Mangga Gold dan
                Fiesta, telekung Haya Collection, handsock Korean Moss Crepe
                Feloles, tasbih 33 biji, dan pewangi bauan Raudhah.
              </p>
              <p>
                Setiap set dibungkus lengkap dalam kotak hadiah bereben satin
                bersama kad jenama Terpesona Premium supaya anda terus sedia
                memberi tanpa perlu membalut semula.
              </p>
            </div>

            <div className="mt-7">
              <a
                href="#tempah"
                className="group inline-flex min-h-[46px] items-center gap-2"
              >
                <span className="inline-flex min-h-[46px] items-center rounded-full bg-[#7E2B41] px-6 text-sm font-semibold text-white transition-colors group-hover:bg-[#621E30]">
                  Tempah Set Anda
                </span>
                <span
                  className="inline-flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#7E2B41] text-white transition-transform duration-200 group-hover:translate-x-1 group-hover:bg-[#621E30]"
                  aria-hidden="true"
                >
                  <ArrowRightIcon className="h-4 w-4" />
                </span>
              </a>
            </div>
          </motion.div>

          {/* Right column: Clean asymmetric editorial gallery using ONLY real Terpesona Premium product photos */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-12 items-start gap-4 sm:gap-5">
              {/* Primary large featured real photo (Set Telekung) */}
              <motion.div
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="col-span-12 sm:col-span-7"
              >
                <div className="overflow-hidden border border-[#111111]/10 bg-white p-2 shadow-sm">
                  <img
                    src="/images/products/set-telekung.jpg"
                    alt="Set Telekung Terpesona Premium dalam kotak hadiah bereben"
                    loading="lazy"
                    className="aspect-square w-full object-cover"
                  />
                </div>
              </motion.div>

              {/* Stacked secondary real product insets (Set Handsock Raya + Set Penghargaan) */}
              <div className="col-span-12 grid grid-cols-2 gap-4 sm:col-span-5 sm:grid-cols-1 sm:gap-5">
                <motion.div
                  initial={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: 0.08 }}
                  className="overflow-hidden border border-[#111111]/10 bg-white p-1.5 shadow-sm"
                >
                  <img
                    src="/images/products/set-handsock-raya.jpg"
                    alt="Set Handsock Raya Terpesona Premium"
                    loading="lazy"
                    className="aspect-square w-full object-cover"
                  />
                </motion.div>

                <motion.div
                  initial={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: 0.14 }}
                  className="overflow-hidden border border-[#111111]/10 bg-white p-1.5 shadow-sm"
                >
                  <img
                    src="/images/products/set-penghargaan.jpg"
                    alt="Set Penghargaan Terpesona Premium dengan bunga sabun mawar"
                    loading="lazy"
                    className="aspect-square w-full object-cover"
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Oversized Blush-Pink Display Wordmark scaled cleanly so all 9 letters fit down to 320px phones */}
        <div
          aria-hidden="true"
          className="mt-10 border-b border-[#111111]/12 pb-4 select-none sm:mt-16 sm:pb-5"
        >
          <p className="text-center font-[family-name:var(--font-wordmark)] text-[clamp(2.15rem,10.8vw,9.2rem)] leading-[0.86] font-black tracking-[-0.03em] whitespace-nowrap text-[#E39AAE] sm:text-left">
            {BRAND.shortMark}
          </p>
        </div>
      </div>
    </section>
  )
}

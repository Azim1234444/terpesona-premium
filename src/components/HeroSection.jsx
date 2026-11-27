import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowRightIcon } from './Icons'

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion()
  const sectionRef = useRef(null)

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 170, damping: 22 })
  const smoothY = useSpring(pointerY, { stiffness: 170, damping: 22 })

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-13, 13])
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10])
  const boxShiftX = useTransform(smoothX, [-0.5, 0.5], [-10, 10])
  const textCounterX = useTransform(smoothX, [-0.5, 0.5], [8, -8])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const boxScrollY = useTransform(scrollYProgress, [0, 1], [0, -44])
  const typeScrollY = useTransform(scrollYProgress, [0, 1], [0, 26])

  const handlePointerMove = (event) => {
    if (prefersReducedMotion || event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    const nx = (event.clientX - rect.left) / rect.width - 0.5
    const ny = (event.clientY - rect.top) / rect.height - 0.5
    pointerX.set(nx)
    pointerY.set(ny)
  }

  const handlePointerLeave = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <section
      id="utama"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip px-4 pt-4 pb-10 sm:px-8 md:pt-0 md:pb-16"
    >
      <div className="mx-auto max-w-6xl">
        {/* Main Hero Focal Composition: symmetric 3-column lockup so pilihan & anda flank the 3D box evenly */}
        <div
          style={{ perspective: 1100 }}
          className="relative mx-auto flex max-w-5xl flex-col items-center justify-start pt-1 pb-2 md:min-h-[420px] md:pt-4 md:pb-16 lg:min-h-[470px]"
        >
          <motion.h1
            id="hero-heading"
            style={
              prefersReducedMotion
                ? undefined
                : { x: textCounterX, y: typeScrollY }
            }
            className="relative z-10 flex w-full flex-col items-center text-center select-none"
          >
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={
                  prefersReducedMotion
                    ? { y: 0, opacity: 1 }
                    : { y: '108%', opacity: 0 }
                }
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.72,
                  delay: prefersReducedMotion ? 0 : 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block font-[family-name:var(--font-display)] text-[clamp(3.1rem,13.5vw,8.8rem)] leading-[0.86] font-extrabold tracking-[-0.03em] text-[#111111] uppercase"
              >
                HADIAH
              </motion.span>
            </span>

            <span className="mt-1 block w-full overflow-hidden md:mt-11 lg:mt-14">
              <motion.span
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 26 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.62,
                  delay: prefersReducedMotion ? 0 : 0.16,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex items-baseline justify-center gap-2.5 font-[family-name:var(--font-display)] text-[clamp(1.95rem,7.8vw,4.85rem)] leading-[1] font-normal tracking-[-0.03em] text-[#111111] md:grid md:grid-cols-[1fr_270px_1fr] md:gap-0 lg:grid-cols-[1fr_345px_1fr]"
              >
                <span className="md:pr-4 md:text-right lg:pr-6">pilihan</span>
                <span className="hidden md:block" aria-hidden="true" />
                <span className="md:pl-4 md:text-left lg:pl-6">anda</span>
              </motion.span>
            </span>
          </motion.h1>

          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.9, y: 16 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            style={
              prefersReducedMotion
                ? undefined
                : {
                    rotateX,
                    rotateY,
                    x: boxShiftX,
                    y: boxScrollY,
                    transformStyle: 'preserve-3d',
                  }
            }
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pointer-events-none relative z-20 mt-2 w-[195px] sm:w-[245px] md:absolute md:top-[67%] md:left-1/2 md:mt-0 md:w-[245px] md:-translate-x-1/2 md:-translate-y-1/2 lg:top-[66%] lg:w-[315px]"
          >
            <img
              src="/images/editorial/hero-giftbox.png"
              alt="Kotak hadiah 3D merah jambu berkilat bereben krom perak Terpesona Premium"
              width={843}
              height={699}
              className="h-auto w-full drop-shadow-[0_24px_30px_rgba(126,43,65,0.22)]"
            />
          </motion.div>
        </div>

        {/* Lower Editorial Split: concise thumb-first CTA above the fold on mobile */}
        <motion.div
          initial={
            prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.58,
            delay: prefersReducedMotion ? 0 : 0.92,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-4 grid grid-cols-1 items-end gap-5 border-t border-[#111111]/10 pt-5 md:mt-6 md:grid-cols-12 md:gap-6 md:border-t-0 md:pt-0"
        >
          <div className="md:col-span-5">
            <p className="text-base leading-snug font-semibold text-[#111111]">
              Susunan kami. Hadiah siap diberi.
            </p>
            <p className="mt-1.5 max-w-xs text-sm text-[#4B4347]">
              7 set kotak hadiah bereben daripada RM25.90 hingga RM55.90, sedia
              digabung dalam satu pesanan.
            </p>
          </div>

          <div className="flex flex-col items-start md:col-span-7 md:items-end">
            <div className="w-full max-w-md md:text-left">
              <p className="hidden text-sm leading-relaxed font-medium text-[#111111] sm:block sm:text-base">
                Setiap kotak hadiah Terpesona Premium menggabungkan kelengkapan
                ibadah, kain pelikat, telekung, dan perincian reben satin yang
                kemas untuk majlis penghargaan, Raya, atau kejutan harian.
              </p>

              <div className="mt-1 flex w-full items-center gap-2.5 sm:mt-4 sm:w-auto">
                <a
                  href="#pilihan-set"
                  className="group inline-flex min-h-[48px] w-full items-center gap-2 active:scale-[0.98] sm:w-auto"
                >
                  <span className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-full bg-[#7E2B41] px-6 text-sm font-semibold text-white transition-colors group-hover:bg-[#621E30] sm:flex-none">
                    Lihat Pilihan Set
                  </span>
                  <span
                    className="inline-flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full bg-[#7E2B41] text-white transition-transform duration-200 group-hover:translate-x-1 group-hover:bg-[#621E30]"
                    aria-hidden="true"
                  >
                    <ArrowRightIcon className="h-4 w-4" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

import { BagIcon, SearchIcon } from './Icons'

function HomeIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 10.5L12 4L20 10.5V19.5H14.5V14H9.5V19.5H4V10.5Z" />
    </svg>
  )
}

function GridIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
    </svg>
  )
}

export default function MobileBottomBar({
  activeSection,
  onOpenSearch,
  onOpenCart,
  cartCount,
}) {
  const isHomeActive =
    activeSection === 'utama' || activeSection === 'pilihan-set'
  const isCatalogActive =
    activeSection === 'koleksi' ||
    activeSection === 'tentang-kami' ||
    activeSection === 'pakej-majlis'

  return (
    <nav
      aria-label="Navigasi pantas mudah alih"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#111111]/12 bg-white/96 pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_20px_rgba(17,17,17,0.06)] backdrop-blur-sm md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-4 gap-1 px-2 py-1.5">
        <a
          href="#utama"
          aria-current={isHomeActive ? 'page' : undefined}
          className={`flex min-h-[50px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold transition-colors active:scale-95 ${
            isHomeActive
              ? 'bg-[#F8E5EA] text-[#5C1F30]'
              : 'text-[#4B4347] hover:text-[#111111]'
          }`}
        >
          <HomeIcon className="h-5 w-5" />
          <span>Utama</span>
        </a>

        <a
          href="#koleksi"
          aria-current={isCatalogActive ? 'page' : undefined}
          className={`flex min-h-[50px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold transition-colors active:scale-95 ${
            isCatalogActive
              ? 'bg-[#F8E5EA] text-[#5C1F30]'
              : 'text-[#4B4347] hover:text-[#111111]'
          }`}
        >
          <GridIcon className="h-5 w-5" />
          <span>Koleksi</span>
        </a>

        <button
          type="button"
          onClick={onOpenSearch}
          className="flex min-h-[50px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold text-[#4B4347] transition-colors active:scale-95 hover:text-[#111111]"
        >
          <SearchIcon className="h-5 w-5" />
          <span>Cari</span>
        </button>

        <button
          type="button"
          onClick={onOpenCart}
          aria-label={`Buka bakul pesanan (${cartCount} kotak)`}
          className="relative flex min-h-[50px] flex-col items-center justify-center gap-0.5 rounded-xl bg-[#7E2B41] text-[11px] font-semibold text-white transition-colors active:scale-95 hover:bg-[#621E30]"
        >
          <span className="relative inline-flex items-center">
            <BagIcon className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#F8E5EA] px-1 text-[10px] font-extrabold text-[#5C1F30]">
                {cartCount}
              </span>
            )}
          </span>
          <span>Bakul{cartCount > 0 ? ` (${cartCount})` : ''}</span>
        </button>
      </div>
    </nav>
  )
}

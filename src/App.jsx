import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import ShowcaseBand from './components/ShowcaseBand'
import EditorialAbout from './components/EditorialAbout'
import CollectionSection from './components/CollectionSection'
import CorporateProcessBand from './components/CorporateProcessBand'
import OrderSection from './components/OrderSection'
import ProductModal from './components/ProductModal'
import SearchModal from './components/SearchModal'
import CartDrawer from './components/CartDrawer'
import MobileBottomBar from './components/MobileBottomBar'

const SECTION_IDS = [
  'utama',
  'pilihan-set',
  'tentang-kami',
  'koleksi',
  'pakej-majlis',
]

export default function App() {
  const [activeSection, setActiveSection] = useState('utama')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [cartItems, setCartItems] = useState([])
  const [toastMessage, setToastMessage] = useState('')

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      Boolean
    )

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.4, 0.7] }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleAddToCart = (product, quantity = 1, note = '') => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? {
                ...item,
                quantity: item.quantity + quantity,
                note: note.trim() ? note.trim() : item.note,
              }
            : item
        )
      }
      return [...prev, { product, quantity, note: note.trim() }]
    })

    setToastMessage(`${product.name} (${quantity} kotak) ditambah ke bakul`)
    window.setTimeout(() => {
      setToastMessage('')
    }, 2800)
  }

  const handleUpdateQty = (productId, nextQty) => {
    if (nextQty <= 0) {
      setCartItems((prev) =>
        prev.filter((item) => item.product.id !== productId)
      )
      return
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity: nextQty } : item
      )
    )
  }

  const handleRemoveCartItem = (productId) => {
    setCartItems((prev) =>
      prev.filter((item) => item.product.id !== productId)
    )
  }

  const handleClearCart = () => {
    setCartItems([])
  }

  const totalCartBoxes = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="min-h-screen bg-[#F6F4F5] text-[#111111]">
      <Header
        activeSection={activeSection}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        cartCount={totalCartBoxes}
      />

      <main id="kandungan-utama">
        <HeroSection />
        <ShowcaseBand
          onSelectProduct={setSelectedProduct}
          onAddToCart={handleAddToCart}
        />
        <EditorialAbout />
        <CollectionSection
          onSelectProduct={setSelectedProduct}
          onAddToCart={handleAddToCart}
        />
        <CorporateProcessBand />
        <OrderSection />
      </main>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={setSelectedProduct}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveCartItem}
        onClear={handleClearCart}
      />

      <MobileBottomBar
        activeSection={activeSection}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        cartCount={totalCartBoxes}
      />

      {/* Non-intrusive live toast positioned cleanly above MobileBottomBar on phones */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22 }}
            className="fixed right-4 bottom-20 left-4 z-40 flex items-center justify-between gap-3 rounded-full bg-[#111111] px-4 py-3 text-xs font-semibold text-white shadow-xl md:right-5 md:bottom-5 md:left-auto md:justify-start md:px-5"
          >
            <span className="truncate">{toastMessage}</span>
            <button
              type="button"
              onClick={() => {
                setToastMessage('')
                setCartOpen(true)
              }}
              className="shrink-0 rounded-full bg-[#DC869B] px-3.5 py-1.5 text-xs font-extrabold text-[#1E0B10] active:scale-95 hover:bg-[#F8E5EA]"
            >
              Lihat Bakul
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

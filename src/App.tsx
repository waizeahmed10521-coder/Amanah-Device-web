import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Droplets,
  Gauge,
  Lightbulb,
  Truck,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  CATEGORIES,
  HERO_IMAGE_URL,
  PRODUCTS,
  type Product,
  type ProductCategory,
} from './data/products';
import { useTheme } from './hooks/useTheme';
import { useReveal } from './hooks/useReveal';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { SavingsEstimator } from './components/SavingsEstimator';
import { Footer } from './components/Footer';

const PILLARS = [
  {
    icon: Lightbulb,
    title: 'Energy Saving',
    text: 'Motion-activated LED lighting and portable solar charging.',
  },
  {
    icon: Droplets,
    title: 'Water Conservation',
    text: 'Touchless infrared sensors and precision flow aerators.',
  },
  {
    icon: Gauge,
    title: 'Pump Protection',
    text: 'Automatic rooftop tank level sensing prevents overflow.',
  },
  {
    icon: Truck,
    title: 'Cash on Delivery',
    text: 'Inspect at your doorstep with free shipping over ৳2,000.',
  },
];

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('All Devices');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [heroImageError, setHeroImageError] = useState(false);

  // Inquiry form state
  const [inqName, setInqName] = useState('');
  const [inqPhone, setInqPhone] = useState('');
  const [inqDevice, setInqDevice] = useState('AutoSense PIR LED Bulb');
  const [inqNote, setInqNote] = useState('');
  const [inqSubmitted, setInqSubmitted] = useState(false);

  const catalogReveal = useReveal<HTMLElement>();
  const missionReveal = useReveal<HTMLElement>();
  const contactReveal = useReveal<HTMLElement>();

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2800);
  };

  const handleAddToCart = (product: Product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    showToast(`Added ${product.name} to your bag`);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => setCartItems([]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All Devices' || product.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.shortTagline.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        (product.bengaliHighlight?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [selectedCategory, searchQuery]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inqName.trim() || !inqPhone.trim()) return;
    setInqSubmitted(true);
  };

  return (
    <div id="top" className="min-h-screen bg-[#F8FAF9] text-[#0E1B16] dark:bg-[#0B120F] dark:text-[#EDF3F0]">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          if (val.trim()) setSelectedCategory('All Devices');
        }}
      />

      <main>
        {/* Hero Split */}
        <section className="mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 lg:px-8 lg:pb-14 lg:pt-12">
          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-center lg:col-span-6 lg:py-8">
              <p className="animate-fade-up text-sm font-medium text-[#006B47] dark:text-[#1EA87A]">
                {BUSINESS_INFO.tagline}
              </p>

              <h1 className="animate-fade-up-delay-1 mt-3 font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#0E1B16] dark:text-[#EDF3F0]">
                Smart electrical devices built to save energy and water.
              </h1>

              <p className="animate-fade-up-delay-2 font-bn mt-5 max-w-xl text-base leading-relaxed text-[#2D3E37] sm:text-lg dark:text-[#C4D3CC]">
                {BUSINESS_INFO.bengaliMotto}
              </p>
              <p className="animate-fade-up-delay-2 mt-2 max-w-xl text-sm leading-relaxed text-[#4A5D54] dark:text-[#9FB2A9]">
                {BUSINESS_INFO.englishMotto}
              </p>

              <div className="animate-fade-up-delay-3 mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#products"
                  className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#006B47] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#005236] dark:bg-[#0D7A55] dark:hover:bg-[#0B6647] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#006B47] dark:focus-visible:ring-offset-[#0B120F]"
                >
                  Shop Devices
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#savings"
                  className="inline-flex h-12 items-center rounded-lg border border-[#CBD6D0] bg-transparent px-5 text-sm font-medium text-[#0E1B16] transition-colors hover:border-[#006B47] hover:text-[#006B47] dark:border-[#2A3F36] dark:text-[#EDF3F0] dark:hover:border-[#1EA87A] dark:hover:text-[#1EA87A] whitespace-nowrap"
                >
                  Estimate Savings
                </a>
              </div>

              <div className="animate-fade-up-delay-3 mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5B6E65] dark:text-[#8FA39A]">
                <span>{BUSINESS_INFO.category}</span>
                <span aria-hidden="true">·</span>
                <span>{BUSINESS_INFO.followers} Facebook followers</span>
                <span aria-hidden="true">·</span>
                <span>Nationwide delivery</span>
              </div>
            </div>

            <div className="animate-fade-up-delay-2 relative min-h-[280px] overflow-hidden rounded-2xl bg-[#E7ECE9] sm:min-h-[380px] lg:col-span-6 lg:min-h-[480px] dark:bg-[#16231D]">
              {!heroImageError ? (
                <img
                  src={HERO_IMAGE_URL}
                  alt="Modern eco-friendly kitchen illuminated by automatic LED lighting with a touchless water-saving faucet"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImageError(true)}
                  className="h-full w-full object-cover lg:absolute lg:inset-0"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-10 text-center text-[#4A5D54] dark:text-[#9FB2A9]">
                  <p className="font-display text-lg font-semibold">Amanah Device Collection</p>
                </div>
              )}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B120F]/75 via-[#0B120F]/30 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white">
                <div>
                  <p className="text-xs text-white/80">Everyday Home Automation</p>
                  <p className="font-display text-base font-semibold sm:text-lg">
                    Motion Lighting · Touchless Taps · Tank Control · Solar
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-column Value Strip */}
          <div className="mt-10 grid grid-cols-2 gap-6 border-y border-[#DCE4E0] py-7 lg:grid-cols-4 lg:gap-8 dark:border-[#22332C]">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="flex items-start gap-3">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#006B47] dark:text-[#1EA87A]" />
                  <div>
                    <h2 className="font-display text-sm font-semibold text-[#0E1B16] dark:text-[#EDF3F0]">
                      {pillar.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#4A5D54] dark:text-[#9FB2A9]">
                      {pillar.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Product Catalog */}
        <section
          id="products"
          ref={catalogReveal.ref}
          className={`reveal-section mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20 ${
            catalogReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium text-[#006B47] dark:text-[#1EA87A]">
                Responsible Hardware Collection
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#0E1B16] sm:text-4xl dark:text-[#EDF3F0]">
                Electrical Devices
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter devices by category"
              className="flex flex-wrap items-center gap-1 rounded-xl bg-[#EBF0ED] p-1 dark:bg-[#14201B]"
            >
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white text-[#0E1B16] shadow-xs dark:bg-[#22332C] dark:text-[#EDF3F0]'
                        : 'text-[#4A5D54] hover:text-[#0E1B16] dark:text-[#9FB2A9] dark:hover:text-[#EDF3F0]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {searchQuery.trim() && (
            <div className="mt-6 flex items-center justify-between gap-4 border-b border-[#DCE4E0] pb-3 text-sm text-[#4A5D54] dark:border-[#22332C] dark:text-[#9FB2A9]">
              <span>
                Showing {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'device' : 'devices'} for "{searchQuery.trim()}"
              </span>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-semibold text-[#006B47] hover:underline dark:text-[#1EA87A]"
              >
                Clear search
              </button>
            </div>
          )}

          {filteredProducts.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-[#DCE4E0] bg-white px-6 py-16 text-center dark:border-[#22332C] dark:bg-[#121C18]">
              <p className="font-display text-lg font-semibold text-[#0E1B16] dark:text-[#EDF3F0]">
                No devices matched your filter
              </p>
              <p className="mt-1.5 text-sm text-[#4A5D54] dark:text-[#9FB2A9]">
                Reset the search query or view all categories to browse our full catalog.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All Devices');
                }}
                className="mt-5 rounded-lg bg-[#006B47] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#005236] dark:bg-[#0D7A55]"
              >
                Show All Devices
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelect={(p) => setActiveProduct(p)}
                  onAddToCart={(p) => handleAddToCart(p, 1)}
                />
              ))}
            </div>
          )}
        </section>

        {/* Story & Interactive Savings Estimator */}
        <section
          id="savings"
          ref={missionReveal.ref}
          className={`reveal-section border-y border-[#DCE4E0] bg-[#F1F5F3] dark:border-[#22332C] dark:bg-[#0E1714] ${
            missionReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div id="about" className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-[#006B47] dark:text-[#1EA87A]">
                  About {BUSINESS_INFO.name}
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0E1B16] sm:text-4xl dark:text-[#EDF3F0]">
                  Save natural resources for the future generation.
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#4A5D54] dark:text-[#9FB2A9]">
                  Every overlooked corridor light, overflowing rooftop water tank, and open kitchen
                  faucet quietly wastes electricity and clean water every day. Amanah Device curates
                  practical, durable electrical tools that help households act responsibly without
                  changing daily comfort.
                </p>
                <p className="font-bn mt-4 text-base leading-relaxed text-[#2D3E37] dark:text-[#C4D3CC]">
                  {BUSINESS_INFO.bengaliMotto}
                </p>

                <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-[#DCE4E0] pt-6 dark:border-[#22332C]">
                  <div>
                    <dt className="text-xs text-[#5B6E65] dark:text-[#8FA39A]">Community</dt>
                    <dd className="mt-1 font-mono-tech text-2xl font-bold text-[#0E1B16] dark:text-[#EDF3F0]">
                      {BUSINESS_INFO.followers}+
                    </dd>
                    <dd className="text-xs text-[#5B6E65] dark:text-[#8FA39A]">
                      Facebook followers
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5B6E65] dark:text-[#8FA39A]">Installation</dt>
                    <dd className="mt-1 font-mono-tech text-2xl font-bold text-[#0E1B16] dark:text-[#EDF3F0]">
                      3–10 min
                    </dd>
                    <dd className="text-xs text-[#5B6E65] dark:text-[#8FA39A]">
                      Most devices DIY-ready
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-7">
                <SavingsEstimator />
              </div>
            </div>
          </div>
        </section>

        {/* Direct Inquiry & Order Help */}
        <section
          id="contact"
          ref={contactReveal.ref}
          className={`reveal-section mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24 ${
            contactReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#006B47] dark:text-[#1EA87A]">
                Customer Support
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0E1B16] dark:text-[#EDF3F0]">
                Need help picking the right fit?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4A5D54] dark:text-[#9FB2A9]">
                Share your phone number and the device you are considering. Our team can confirm
                faucet thread sizes, bulb holder types, or pump motor horsepower before you order.
              </p>

              <div className="mt-6 space-y-2 border-t border-[#DCE4E0] pt-6 text-sm text-[#4A5D54] dark:border-[#22332C] dark:text-[#9FB2A9]">
                <p>
                  <span className="font-semibold text-[#0E1B16] dark:text-[#EDF3F0]">Store:</span>{' '}
                  {BUSINESS_INFO.name} ({BUSINESS_INFO.category})
                </p>
                <p>
                  <span className="font-semibold text-[#0E1B16] dark:text-[#EDF3F0]">Delivery:</span>{' '}
                  Nationwide Cash on Delivery · Free over ৳2,000
                </p>
                <p>
                  <span className="font-semibold text-[#0E1B16] dark:text-[#EDF3F0]">Warranty:</span>{' '}
                  12 to 24 months depending on device category
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#DCE4E0] bg-white p-6 sm:p-8 dark:border-[#22332C] dark:bg-[#121C18]">
                {inqSubmitted ? (
                  <div className="py-8 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-[#006B47] dark:text-[#1EA87A]" />
                    <h3 className="mt-3 font-display text-xl font-bold text-[#0E1B16] dark:text-[#EDF3F0]">
                      Callback request received
                    </h3>
                    <p className="mt-2 text-sm text-[#4A5D54] dark:text-[#9FB2A9]">
                      Thank you, {inqName}. We will reach out to{' '}
                      <span className="font-mono-tech text-[#0E1B16] dark:text-[#EDF3F0]">
                        {inqPhone}
                      </span>{' '}
                      about {inqDevice}.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setInqSubmitted(false);
                        setInqName('');
                        setInqPhone('');
                        setInqNote('');
                      }}
                      className="mt-6 rounded-lg border border-[#CBD6D0] px-5 py-2.5 text-sm font-medium text-[#0E1B16] transition-colors hover:border-[#006B47] dark:border-[#2A3F36] dark:text-[#EDF3F0] dark:hover:border-[#1EA87A]"
                    >
                      Send another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inq-name"
                          className="block text-xs font-semibold text-[#0E1B16] dark:text-[#EDF3F0]"
                        >
                          Your name
                        </label>
                        <input
                          id="inq-name"
                          type="text"
                          required
                          value={inqName}
                          onChange={(e) => setInqName(e.target.value)}
                          placeholder="Full name"
                          className="mt-1.5 h-11 w-full rounded-lg border border-[#CBD6D0] bg-[#F8FAF9] px-3.5 text-sm text-[#0E1B16] placeholder:text-[#7D8F86] focus:border-[#006B47] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#006B47]/20 dark:border-[#2A3F36] dark:bg-[#0F1915] dark:text-[#EDF3F0] dark:focus:border-[#1EA87A]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="inq-phone"
                          className="block text-xs font-semibold text-[#0E1B16] dark:text-[#EDF3F0]"
                        >
                          Phone number
                        </label>
                        <input
                          id="inq-phone"
                          type="tel"
                          required
                          value={inqPhone}
                          onChange={(e) => setInqPhone(e.target.value)}
                          placeholder="01XXXXXXXXX"
                          className="mt-1.5 h-11 w-full rounded-lg border border-[#CBD6D0] bg-[#F8FAF9] px-3.5 font-mono-tech text-sm text-[#0E1B16] placeholder:text-[#7D8F86] focus:border-[#006B47] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#006B47]/20 dark:border-[#2A3F36] dark:bg-[#0F1915] dark:text-[#EDF3F0] dark:focus:border-[#1EA87A]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inq-device"
                        className="block text-xs font-semibold text-[#0E1B16] dark:text-[#EDF3F0]"
                      >
                        Device of interest
                      </label>
                      <select
                        id="inq-device"
                        value={inqDevice}
                        onChange={(e) => setInqDevice(e.target.value)}
                        className="mt-1.5 h-11 w-full rounded-lg border border-[#CBD6D0] bg-[#F8FAF9] px-3.5 text-sm text-[#0E1B16] focus:border-[#006B47] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#006B47]/20 dark:border-[#2A3F36] dark:bg-[#0F1915] dark:text-[#EDF3F0] dark:focus:border-[#1EA87A]"
                      >
                        {PRODUCTS.map((p) => (
                          <option key={p.id} value={p.name}>
                            {p.name}
                          </option>
                        ))}
                        <option value="Bulk / Building Order">Bulk / Building Order</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inq-note"
                        className="block text-xs font-semibold text-[#0E1B16] dark:text-[#EDF3F0]"
                      >
                        Message (optional)
                      </label>
                      <textarea
                        id="inq-note"
                        rows={3}
                        value={inqNote}
                        onChange={(e) => setInqNote(e.target.value)}
                        placeholder="Ask about compatibility, wiring, or delivery timing..."
                        className="mt-1.5 w-full rounded-lg border border-[#CBD6D0] bg-[#F8FAF9] p-3.5 text-sm text-[#0E1B16] placeholder:text-[#7D8F86] focus:border-[#006B47] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#006B47]/20 dark:border-[#2A3F36] dark:bg-[#0F1915] dark:text-[#EDF3F0] dark:focus:border-[#1EA87A]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex h-11 items-center justify-center rounded-lg bg-[#006B47] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#005236] dark:bg-[#0D7A55] dark:hover:bg-[#0B6647]"
                    >
                      Request Callback
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={(product, qty) => handleAddToCart(product, qty)}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-xl border border-[#22332C] bg-[#0E1B16] px-4 py-3 text-sm font-medium text-white shadow-lg dark:border-[#2A3F36] dark:bg-[#192621] animate-toast-in"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1EA87A]" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartOpen(true);
            }}
            className="ml-1 text-xs font-semibold text-[#1EA87A] hover:underline whitespace-nowrap"
          >
            View bag
          </button>
        </div>
      )}
    </div>
  );
}

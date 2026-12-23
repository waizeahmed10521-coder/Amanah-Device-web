import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Search, ShoppingBag, Sun, X } from 'lucide-react';
import { AmanahLogo } from './AmanahLogo';
import type { ThemeMode } from '../hooks/useTheme';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  cartCount: number;
  onOpenCart: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

const NAV_LINKS = [
  { label: 'Products', href: '#products' },
  { label: 'Savings', href: '#savings' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({
  theme,
  onToggleTheme,
  cartCount,
  onOpenCart,
  searchQuery,
  onSearchChange,
}: NavbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  const handleSearchToggle = () => {
    if (searchOpen && searchQuery) {
      onSearchChange('');
    }
    setSearchOpen((prev) => !prev);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target = document.getElementById('products');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F8FAF9]/92 dark:bg-[#0B120F]/92 backdrop-blur-md border-b border-[#DCE4E0] dark:border-[#22332C]'
          : 'bg-[#F8FAF9] dark:bg-[#0B120F] border-b border-[#DCE4E0]/70 dark:border-[#22332C]/70'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006B47] dark:focus-visible:ring-[#1EA87A] rounded-md"
        >
          <AmanahLogo className="h-7 w-7 shrink-0" />
          <span className="font-display text-lg font-bold tracking-tight text-[#0E1B16] dark:text-[#EDF3F0] whitespace-nowrap">
            Amanah Device
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A5D54] dark:text-[#9FB2A9]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#0E1B16] dark:hover:text-[#EDF3F0] after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#006B47] dark:after:bg-[#1EA87A] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={handleSearchToggle}
            aria-label={searchOpen ? 'Close search' : 'Search devices'}
            aria-expanded={searchOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#4A5D54] transition-colors hover:bg-[#E7ECE9] hover:text-[#0E1B16] dark:text-[#9FB2A9] dark:hover:bg-[#192621] dark:hover:text-[#EDF3F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006B47] dark:focus-visible:ring-[#1EA87A]"
          >
            {searchOpen ? <X className="h-[18px] w-[18px]" /> : <Search className="h-[18px] w-[18px]" />}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#4A5D54] transition-colors hover:bg-[#E7ECE9] hover:text-[#0E1B16] dark:text-[#9FB2A9] dark:hover:bg-[#192621] dark:hover:text-[#EDF3F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006B47] dark:focus-visible:ring-[#1EA87A]"
          >
            <span className="relative h-[18px] w-[18px]">
              <Sun
                className={`absolute inset-0 h-[18px] w-[18px] transition-all duration-200 ${
                  theme === 'dark' ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-75 opacity-0'
                }`}
              />
              <Moon
                className={`absolute inset-0 h-[18px] w-[18px] transition-all duration-200 ${
                  theme === 'light' ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-75 opacity-0'
                }`}
              />
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag, ${cartCount} items`}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#006B47] px-3.5 text-sm font-medium text-white transition-colors hover:bg-[#005236] dark:bg-[#0D7A55] dark:hover:bg-[#0B6647] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#006B47] dark:focus-visible:ring-offset-[#0B120F]"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">Bag</span>
            <span className="font-mono-tech text-xs font-medium leading-none">{cartCount}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#4A5D54] transition-colors hover:bg-[#E7ECE9] dark:text-[#9FB2A9] dark:hover:bg-[#192621] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-[#DCE4E0] bg-white/95 px-4 py-3 dark:border-[#22332C] dark:bg-[#121C18]/95 animate-fade-in">
          <form onSubmit={handleSearchSubmit} className="mx-auto flex max-w-2xl items-center gap-3">
            <Search className="h-4 w-4 shrink-0 text-[#4A5D54] dark:text-[#9FB2A9]" />
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search motion bulbs, pump controllers, sensor faucets..."
              className="w-full bg-transparent text-sm text-[#0E1B16] placeholder:text-[#6B7E75] focus:outline-none dark:text-[#EDF3F0] dark:placeholder:text-[#788D83]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="text-xs font-medium text-[#4A5D54] hover:text-[#0E1B16] dark:text-[#9FB2A9] dark:hover:text-[#EDF3F0] whitespace-nowrap shrink-0"
              >
                Clear
              </button>
            )}
          </form>
        </div>
      )}

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#DCE4E0] bg-white px-4 py-3 dark:border-[#22332C] dark:bg-[#121C18] md:hidden animate-fade-in"
        >
          <div className="flex flex-col divide-y divide-[#EEF2F0] dark:divide-[#1F2E28]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-sm font-medium text-[#0E1B16] dark:text-[#EDF3F0]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

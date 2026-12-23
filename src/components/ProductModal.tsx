import { useEffect, useState } from 'react';
import { Check, Minus, Plus, ShieldCheck, X, Zap } from 'lucide-react';
import { formatBdt, type Product } from '../data/products';
import { BundleSchematicVisual } from './ProductCard';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setQuantity(1);
    setImageError(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="absolute inset-0 bg-[#0B120F]/55 backdrop-blur-xs animate-fade-in"
        onClick={onClose}
      />

      <div className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#DCE4E0] bg-white shadow-2xl dark:border-[#22332C] dark:bg-[#121C18] md:flex-row animate-modal-in">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0E1B16] shadow-sm transition-colors hover:bg-[#EEF2F0] dark:bg-[#192621]/90 dark:text-[#EDF3F0] dark:hover:bg-[#22332C]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-[4/3] w-full shrink-0 bg-[#EEF2F0] dark:bg-[#16231D] md:aspect-auto md:w-[48%]">
          {product.isBundle ? (
            <BundleSchematicVisual />
          ) : !imageError && product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-8 text-[#4A5D54] dark:text-[#9FB2A9]">
              <Zap className="h-10 w-10 text-[#006B47] dark:text-[#1EA87A]" />
              <span className="text-sm font-medium">{product.name}</span>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col overflow-y-auto p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs text-[#5B6E65] dark:text-[#8FA39A]">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tech">{product.sku}</span>
            <span aria-hidden="true">·</span>
            <span>{product.stockStatus}</span>
          </div>

          <h2
            id="product-modal-title"
            className="mt-2 font-display text-2xl font-bold text-[#0E1B16] dark:text-[#EDF3F0]"
          >
            {product.name}
          </h2>

          {product.bengaliHighlight && (
            <p className="font-bn mt-1.5 text-sm font-medium text-[#006B47] dark:text-[#1EA87A]">
              {product.bengaliHighlight}
            </p>
          )}

          <div className="mt-3 flex items-baseline gap-3">
            <span className="font-mono-tech text-2xl font-semibold text-[#0E1B16] dark:text-[#EDF3F0]">
              {formatBdt(product.priceBdt)}
            </span>
            <span className="text-xs text-[#5B6E65] dark:text-[#8FA39A]">
              {product.variantLabel}
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#4A5D54] dark:text-[#9FB2A9]">
            {product.description}
          </p>

          <ul className="mt-4 space-y-2">
            {product.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-[#2D3E37] dark:text-[#C4D3CC]"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#006B47] dark:text-[#1EA87A]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-[#E6ECE9] pt-5 dark:border-[#22332C]">
            <h3 className="text-xs font-semibold text-[#0E1B16] dark:text-[#EDF3F0]">
              Technical specifications
            </h3>
            <dl className="mt-3 divide-y divide-[#EEF2F0] text-sm dark:divide-[#1D2B25]">
              {product.specs.map((spec) => (
                <div key={spec.label} className="flex items-center justify-between gap-4 py-2">
                  <dt className="text-[#5B6E65] dark:text-[#8FA39A]">{spec.label}</dt>
                  <dd className="font-mono-tech text-right text-xs font-medium text-[#0E1B16] dark:text-[#EDF3F0]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-5 flex items-center gap-2 text-xs text-[#4A5D54] dark:text-[#9FB2A9]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#006B47] dark:text-[#1EA87A]" />
            <span>{product.warranty} · Cash on Delivery inspection supported</span>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
            <div className="inline-flex h-11 items-center rounded-lg border border-[#DCE4E0] bg-[#F8FAF9] dark:border-[#2A3F36] dark:bg-[#16231D]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-full w-10 items-center justify-center text-[#4A5D54] hover:text-[#0E1B16] dark:text-[#9FB2A9] dark:hover:text-[#EDF3F0]"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center font-mono-tech text-sm font-semibold text-[#0E1B16] dark:text-[#EDF3F0]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                aria-label="Increase quantity"
                className="flex h-full w-10 items-center justify-center text-[#4A5D54] hover:text-[#0E1B16] dark:text-[#9FB2A9] dark:hover:text-[#EDF3F0]"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex h-11 flex-1 items-center justify-center rounded-lg bg-[#006B47] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#005236] dark:bg-[#0D7A55] dark:hover:bg-[#0B6647] whitespace-nowrap"
            >
              Add to Bag · {formatBdt(product.priceBdt * quantity)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

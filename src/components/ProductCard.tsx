import { useState } from 'react';
import { ArrowUpRight, Plus, Zap } from 'lucide-react';
import { formatBdt, type Product } from '../data/products';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export function BundleSchematicVisual({ compact = false }: { compact?: boolean }) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#EEF2F0] p-6 text-[#0E1B16] dark:bg-[#16231D] dark:text-[#EDF3F0]">
      <svg
        viewBox="0 0 360 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={compact ? 'h-36 w-auto' : 'h-48 w-auto sm:h-56'}
        aria-hidden="true"
      >
        <rect
          x="18"
          y="22"
          width="324"
          height="176"
          rx="12"
          className="fill-white/80 stroke-[#CBD6D0] dark:fill-[#0F1915]/80 dark:stroke-[#2A3F36]"
          strokeWidth="1.2"
        />
        {/* Motion Bulb Schematic */}
        <g transform="translate(88, 108)">
          <circle
            cx="0"
            cy="-16"
            r="34"
            className="fill-[#006B47]/8 stroke-[#006B47]/25 dark:fill-[#1EA87A]/10 dark:stroke-[#1EA87A]/30"
            strokeDasharray="4 4"
          />
          <path
            d="M-19 -22C-19 -33 -10 -42 0 -42C10 -42 19 -33 19 -22C19 -14 14 -8 10 -2V6H-10V-2C-14 -8 -19 -14 -19 -22Z"
            className="fill-white stroke-[#006B47] dark:fill-[#192621] dark:stroke-[#1EA87A]"
            strokeWidth="2"
          />
          <circle cx="0" cy="-21" r="6" className="fill-[#D99B26]/30 stroke-[#D99B26]" strokeWidth="1.5" />
          <rect x="-8" y="8" width="16" height="9" rx="2" className="fill-[#DCE4E0] dark:fill-[#2A3F36]" />
          <text
            x="0"
            y="40"
            textAnchor="middle"
            className="fill-[#4A5D54] text-[10px] font-medium dark:fill-[#9FB2A9]"
          >
            1× PIR Bulb
          </text>
        </g>

        {/* Plus Connector */}
        <g transform="translate(172, 100)">
          <line x1="-8" y1="0" x2="8" y2="0" className="stroke-[#006B47] dark:stroke-[#1EA87A]" strokeWidth="2" strokeLinecap="round" />
          <line x1="0" y1="-8" x2="0" y2="8" className="stroke-[#006B47] dark:stroke-[#1EA87A]" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Aerator Pair Schematic */}
        <g transform="translate(262, 108)">
          <rect
            x="-36"
            y="-36"
            width="30"
            height="42"
            rx="5"
            className="fill-white stroke-[#006B47] dark:fill-[#192621] dark:stroke-[#1EA87A]"
            strokeWidth="2"
          />
          <line x1="-30" y1="-22" x2="-12" y2="-22" className="stroke-[#CBD6D0] dark:stroke-[#2A3F36]" strokeWidth="2" />
          <line x1="-30" y1="-10" x2="-12" y2="-10" className="stroke-[#CBD6D0] dark:stroke-[#2A3F36]" strokeWidth="2" />
          <circle cx="-21" cy="-2" r="2.5" className="fill-[#D99B26]" />

          <rect
            x="4"
            y="-36"
            width="30"
            height="42"
            rx="5"
            className="fill-white stroke-[#006B47] dark:fill-[#192621] dark:stroke-[#1EA87A]"
            strokeWidth="2"
          />
          <line x1="10" y1="-22" x2="28" y2="-22" className="stroke-[#CBD6D0] dark:stroke-[#2A3F36]" strokeWidth="2" />
          <line x1="10" y1="-10" x2="28" y2="-10" className="stroke-[#CBD6D0] dark:stroke-[#2A3F36]" strokeWidth="2" />
          <circle cx="19" cy="-2" r="2.5" className="fill-[#D99B26]" />

          <text
            x="0"
            y="40"
            textAnchor="middle"
            className="fill-[#4A5D54] text-[10px] font-medium dark:fill-[#9FB2A9]"
          >
            2× Flow Aerators
          </text>
        </g>

        <text
          x="180"
          y="46"
          textAnchor="middle"
          className="fill-[#006B47] text-[11px] font-semibold tracking-wide dark:fill-[#1EA87A]"
        >
          3-Piece Home Starter Bundle
        </text>
      </svg>
    </div>
  );
}

export function ProductCard({ product, onSelect, onAddToCart }: ProductCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#DCE4E0] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-14px_rgba(14,27,22,0.16)] dark:border-[#22332C] dark:bg-[#121C18] dark:hover:shadow-[0_12px_28px_-14px_rgba(0,0,0,0.45)]">
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEF2F0] text-left dark:bg-[#16231D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#006B47] dark:focus-visible:ring-[#1EA87A]"
        aria-label={`View details for ${product.name}`}
      >
        {product.isBundle ? (
          <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.02]">
            <BundleSchematicVisual compact />
          </div>
        ) : !imageError && product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#EEF2F0] p-6 text-center text-[#4A5D54] dark:bg-[#16231D] dark:text-[#9FB2A9]">
            <Zap className="h-7 w-7 text-[#006B47] dark:text-[#1EA87A]" />
            <span className="text-sm font-medium">{product.name}</span>
          </div>
        )}
      </button>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#5B6E65] dark:text-[#8FA39A]">
          <span className="truncate">{product.category}</span>
          <span aria-hidden="true" className="text-[#CBD6D0] dark:text-[#2A3F36]">
            ·
          </span>
          <span className="shrink-0">{product.stockStatus}</span>
        </div>

        <button
          type="button"
          onClick={() => onSelect(product)}
          className="mt-2 flex items-start justify-between gap-2 text-left focus-visible:outline-none"
        >
          <h3 className="font-display text-lg font-semibold leading-snug text-[#0E1B16] transition-colors group-hover:text-[#006B47] dark:text-[#EDF3F0] dark:group-hover:text-[#1EA87A]">
            {product.name}
          </h3>
          <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#8B9D94] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#006B47] dark:group-hover:text-[#1EA87A]" />
        </button>

        <p className="mt-1.5 text-sm leading-relaxed text-[#4A5D54] dark:text-[#9FB2A9]">
          {product.shortTagline}
        </p>

        {product.bengaliHighlight && (
          <p className="font-bn mt-1.5 text-xs font-medium text-[#006B47] dark:text-[#1EA87A]">
            {product.bengaliHighlight}
          </p>
        )}

        <div className="mt-auto pt-5">
          <div className="flex items-end justify-between gap-4 border-t border-[#EDF1EF] pt-4 dark:border-[#1E2E27]">
          <div>
            <p className="font-mono-tech text-lg font-semibold text-[#0E1B16] dark:text-[#EDF3F0]">
              {formatBdt(product.priceBdt)}
            </p>
            <p className="text-xs text-[#64776E] dark:text-[#869B91]">{product.variantLabel}</p>
          </div>

          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg bg-[#0E1B16] px-3.5 text-xs font-medium text-white transition-colors hover:bg-[#006B47] dark:bg-[#EDF3F0] dark:text-[#0B120F] dark:hover:bg-[#1EA87A] dark:hover:text-[#07110D] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006B47] dark:focus-visible:ring-[#1EA87A]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add to Bag
          </button>
          </div>
        </div>
      </div>
    </article>
  );
}

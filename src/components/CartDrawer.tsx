import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { BUSINESS_INFO, formatBdt, type Product } from '../data/products';
import { BundleSchematicVisual } from './ProductCard';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  totalBdt: number;
  itemCount: number;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Dhaka Metro');
  const [address, setAddress] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open && step === 'confirmed') {
      // keep confirmation visible if reopened right after order until closed manually
    } else if (open && items.length === 0 && step === 'checkout') {
      setStep('bag');
    }
  }, [open, items.length, step]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.priceBdt * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const qualifiesFreeDelivery = subtotal >= BUSINESS_INFO.freeDeliveryThresholdBdt;
  const deliveryFee = items.length === 0 ? 0 : qualifiesFreeDelivery ? 0 : BUSINESS_INFO.standardDeliveryFeeBdt;
  const total = subtotal + deliveryFee;
  const remainingForFree = Math.max(0, BUSINESS_INFO.freeDeliveryThresholdBdt - subtotal);
  const progressPercent = Math.min(100, Math.round((subtotal / BUSINESS_INFO.freeDeliveryThresholdBdt) * 100));

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('bag');
      setConfirmation(null);
    }
    onClose();
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setFormError('Please enter your name, phone number, and delivery address.');
      return;
    }
    setFormError('');
    const orderNum = `AD-${Math.floor(1040 + Math.random() * 8900)}`;
    setConfirmation({
      orderNumber: orderNum,
      customerName: customerName.trim(),
      phone: phone.trim(),
      city,
      address: address.trim(),
      totalBdt: total,
      itemCount: totalCount,
    });
    onClearCart();
    setStep('confirmed');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <div
        className="absolute inset-0 bg-[#0B120F]/50 backdrop-blur-xs animate-fade-in"
        onClick={handleClose}
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#DCE4E0] bg-white shadow-2xl dark:border-[#22332C] dark:bg-[#121C18] animate-drawer-in">
        <div className="flex items-center justify-between border-b border-[#DCE4E0] px-6 py-4 dark:border-[#22332C]">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to bag"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#4A5D54] hover:bg-[#EEF2F0] dark:text-[#9FB2A9] dark:hover:bg-[#192621]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <h2 className="font-display text-lg font-bold text-[#0E1B16] dark:text-[#EDF3F0]">
              {step === 'bag'
                ? `Your Bag (${totalCount})`
                : step === 'checkout'
                  ? 'Cash on Delivery Order'
                  : 'Order Confirmed'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close bag"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#4A5D54] transition-colors hover:bg-[#EEF2F0] dark:text-[#9FB2A9] dark:hover:bg-[#192621]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {step === 'bag' && (
          <>
            {items.length > 0 && (
              <div className="border-b border-[#EDF1EF] bg-[#F8FAF9] px-6 py-3 dark:border-[#1E2E27] dark:bg-[#16231D]">
                <p className="text-xs text-[#4A5D54] dark:text-[#9FB2A9]">
                  {qualifiesFreeDelivery
                    ? 'Free home delivery unlocked on this order.'
                    : `Add ${formatBdt(remainingForFree)} more for free nationwide delivery.`}
                </p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#DCE4E0] dark:bg-[#22332C]">
                  <div
                    className="h-full rounded-full bg-[#006B47] transition-all duration-300 dark:bg-[#1EA87A]"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <ShoppingBag className="h-10 w-10 text-[#9FB2A9] dark:text-[#4A5D54]" />
                  <p className="mt-4 font-display text-base font-semibold text-[#0E1B16] dark:text-[#EDF3F0]">
                    Your bag is currently empty
                  </p>
                  <p className="mt-1.5 max-w-xs text-sm text-[#4A5D54] dark:text-[#9FB2A9]">
                    Add energy-saving or water-saving devices to place a Cash on Delivery order.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-6 rounded-lg bg-[#006B47] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#005236] dark:bg-[#0D7A55] dark:hover:bg-[#0B6647]"
                  >
                    Browse Devices
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#EDF1EF] dark:divide-[#1E2E27]">
                  {items.map(({ product, quantity }) => (
                    <li key={product.id} className="flex gap-4 py-4 first:pt-0">
                      <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-[#EEF2F0] dark:bg-[#16231D]">
                        {product.isBundle ? (
                          <BundleSchematicVisual compact />
                        ) : (
                          <img
                            src={product.imageUrl}
                            alt={product.imageAlt}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover"
                          />
                        )}
                      </div>

                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="text-sm font-semibold text-[#0E1B16] dark:text-[#EDF3F0]">
                              {product.name}
                            </h3>
                            <p className="mt-0.5 text-xs text-[#64776E] dark:text-[#869B91]">
                              {product.variantLabel}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(product.id)}
                            aria-label={`Remove ${product.name}`}
                            className="p-1 text-[#7D8F86] transition-colors hover:text-[#B91C1C] dark:text-[#6B7E75] dark:hover:text-[#F87171]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex h-8 items-center rounded-md border border-[#DCE4E0] dark:border-[#2A3F36]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(product.id, -1)}
                              aria-label={`Decrease quantity of ${product.name}`}
                              className="flex h-full w-8 items-center justify-center text-[#4A5D54] hover:text-[#0E1B16] dark:text-[#9FB2A9] dark:hover:text-[#EDF3F0]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-7 text-center font-mono-tech text-xs font-medium text-[#0E1B16] dark:text-[#EDF3F0]">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(product.id, 1)}
                              aria-label={`Increase quantity of ${product.name}`}
                              className="flex h-full w-8 items-center justify-center text-[#4A5D54] hover:text-[#0E1B16] dark:text-[#9FB2A9] dark:hover:text-[#EDF3F0]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <span className="font-mono-tech text-sm font-semibold text-[#0E1B16] dark:text-[#EDF3F0]">
                            {formatBdt(product.priceBdt * quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[#DCE4E0] bg-[#F8FAF9] px-6 py-5 dark:border-[#22332C] dark:bg-[#101A16]">
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between text-[#4A5D54] dark:text-[#9FB2A9]">
                    <dt>Subtotal</dt>
                    <dd className="font-mono-tech font-medium text-[#0E1B16] dark:text-[#EDF3F0]">
                      {formatBdt(subtotal)}
                    </dd>
                  </div>
                  <div className="flex justify-between text-[#4A5D54] dark:text-[#9FB2A9]">
                    <dt>Home delivery</dt>
                    <dd className="font-mono-tech font-medium text-[#0E1B16] dark:text-[#EDF3F0]">
                      {deliveryFee === 0 ? 'Free' : formatBdt(deliveryFee)}
                    </dd>
                  </div>
                  <div className="flex justify-between border-t border-[#DCE4E0] pt-2.5 text-base font-semibold text-[#0E1B16] dark:border-[#22332C] dark:text-[#EDF3F0]">
                    <dt>Total (COD)</dt>
                    <dd className="font-mono-tech">{formatBdt(total)}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="mt-4 flex h-11 w-full items-center justify-center rounded-lg bg-[#006B47] text-sm font-semibold text-white transition-colors hover:bg-[#005236] dark:bg-[#0D7A55] dark:hover:bg-[#0B6647]"
                >
                  Proceed to Order
                </button>
              </div>
            )}
          </>
        )}

        {step === 'checkout' && (
          <form onSubmit={handleOrderSubmit} className="flex flex-1 flex-col overflow-y-auto">
            <div className="flex-1 space-y-4 px-6 py-5">
              <p className="text-sm text-[#4A5D54] dark:text-[#9FB2A9]">
                Pay cash when your devices arrive. Our team calls before dispatch to verify installation fit.
              </p>

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-semibold text-[#0E1B16] dark:text-[#EDF3F0]"
                >
                  Full name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#CBD6D0] bg-white px-3.5 text-sm text-[#0E1B16] placeholder:text-[#7D8F86] focus:border-[#006B47] focus:outline-none focus:ring-2 focus:ring-[#006B47]/20 dark:border-[#2A3F36] dark:bg-[#0F1915] dark:text-[#EDF3F0] dark:placeholder:text-[#6B7E75] dark:focus:border-[#1EA87A]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-semibold text-[#0E1B16] dark:text-[#EDF3F0]"
                >
                  Phone number
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#CBD6D0] bg-white px-3.5 font-mono-tech text-sm text-[#0E1B16] placeholder:text-[#7D8F86] focus:border-[#006B47] focus:outline-none focus:ring-2 focus:ring-[#006B47]/20 dark:border-[#2A3F36] dark:bg-[#0F1915] dark:text-[#EDF3F0] dark:placeholder:text-[#6B7E75] dark:focus:border-[#1EA87A]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-city"
                  className="block text-xs font-semibold text-[#0E1B16] dark:text-[#EDF3F0]"
                >
                  Delivery area
                </label>
                <select
                  id="checkout-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#CBD6D0] bg-white px-3.5 text-sm text-[#0E1B16] focus:border-[#006B47] focus:outline-none focus:ring-2 focus:ring-[#006B47]/20 dark:border-[#2A3F36] dark:bg-[#0F1915] dark:text-[#EDF3F0] dark:focus:border-[#1EA87A]"
                >
                  <option value="Dhaka Metro">Dhaka Metro</option>
                  <option value="Chattogram">Chattogram</option>
                  <option value="Sylhet">Sylhet</option>
                  <option value="Rajshahi">Rajshahi</option>
                  <option value="Khulna">Khulna</option>
                  <option value="Other District">Other District</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-xs font-semibold text-[#0E1B16] dark:text-[#EDF3F0]"
                >
                  Street address / House & Road
                </label>
                <textarea
                  id="checkout-address"
                  required
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House number, road, sector, or local landmark"
                  className="mt-1.5 w-full rounded-lg border border-[#CBD6D0] bg-white p-3.5 text-sm text-[#0E1B16] placeholder:text-[#7D8F86] focus:border-[#006B47] focus:outline-none focus:ring-2 focus:ring-[#006B47]/20 dark:border-[#2A3F36] dark:bg-[#0F1915] dark:text-[#EDF3F0] dark:placeholder:text-[#6B7E75] dark:focus:border-[#1EA87A]"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-[#B91C1C] dark:text-[#F87171]">
                  {formError}
                </p>
              )}
            </div>

            <div className="border-t border-[#DCE4E0] bg-[#F8FAF9] px-6 py-5 dark:border-[#22332C] dark:bg-[#101A16]">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#4A5D54] dark:text-[#9FB2A9]">
                  Payable on delivery ({totalCount} items)
                </span>
                <span className="font-mono-tech text-base font-bold text-[#0E1B16] dark:text-[#EDF3F0]">
                  {formatBdt(total)}
                </span>
              </div>
              <button
                type="submit"
                className="mt-4 flex h-11 w-full items-center justify-center rounded-lg bg-[#006B47] text-sm font-semibold text-white transition-colors hover:bg-[#005236] dark:bg-[#0D7A55] dark:hover:bg-[#0B6647]"
              >
                Confirm Cash on Delivery Order
              </button>
            </div>
          </form>
        )}

        {step === 'confirmed' && confirmation && (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-10 text-center">
            <CheckCircle2 className="h-12 w-12 text-[#006B47] dark:text-[#1EA87A]" />
            <h3 className="mt-4 font-display text-xl font-bold text-[#0E1B16] dark:text-[#EDF3F0]">
              Order #{confirmation.orderNumber} Confirmed
            </h3>
            <p className="mt-2 max-w-xs text-sm text-[#4A5D54] dark:text-[#9FB2A9]">
              Preparing shipment for {confirmation.customerName}. We will contact{' '}
              <span className="font-mono-tech text-[#0E1B16] dark:text-[#EDF3F0]">
                {confirmation.phone}
              </span>{' '}
              prior to delivery.
            </p>

            <div className="mt-6 w-full rounded-xl border border-[#DCE4E0] bg-[#F8FAF9] p-4 text-left text-sm dark:border-[#22332C] dark:bg-[#16231D]">
              <dl className="space-y-2">
                <div className="flex justify-between">
                  <dt className="text-[#5B6E65] dark:text-[#8FA39A]">Destination</dt>
                  <dd className="font-medium text-[#0E1B16] dark:text-[#EDF3F0]">{confirmation.city}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#5B6E65] dark:text-[#8FA39A]">Address</dt>
                  <dd className="text-right text-[#0E1B16] dark:text-[#EDF3F0]">{confirmation.address}</dd>
                </div>
                <div className="flex justify-between border-t border-[#DCE4E0] pt-2 dark:border-[#22332C]">
                  <dt className="font-medium text-[#0E1B16] dark:text-[#EDF3F0]">Total Cash on Delivery</dt>
                  <dd className="font-mono-tech font-bold text-[#006B47] dark:text-[#1EA87A]">
                    {formatBdt(confirmation.totalBdt)}
                  </dd>
                </div>
              </dl>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="mt-7 h-11 w-full rounded-lg bg-[#0E1B16] text-sm font-semibold text-white transition-colors hover:bg-[#006B47] dark:bg-[#EDF3F0] dark:text-[#0B120F] dark:hover:bg-[#1EA87A]"
            >
              Continue Browsing
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

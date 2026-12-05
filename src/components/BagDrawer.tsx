import { FormEvent, useEffect, useState } from 'react';
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  formatCOP,
} from '../data/catalog';
import { BagItem, CheckoutFormData, OrderReceipt, Product } from '../types';
import { ResilientImage } from './ResilientImage';

interface BagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  bag: BagItem[];
  catalog: Product[];
  onIncrementItem: (index: number) => void;
  onDecrementItem: (index: number) => void;
  onRemoveItem: (index: number) => void;
  onConfirmOrder: (customer: CheckoutFormData) => OrderReceipt;
  lastOrder: OrderReceipt | null;
  onClearLastOrder: () => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';

const INITIAL_FORM: CheckoutFormData = {
  fullName: '',
  phone: '',
  city: '',
  address: '',
  paymentMethod: 'contraentrega',
  notes: '',
};

export function BagDrawer({
  isOpen,
  onClose,
  bag,
  catalog,
  onIncrementItem,
  onDecrementItem,
  onRemoveItem,
  onConfirmOrder,
  lastOrder,
  onClearLastOrder,
}: BagDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [form, setForm] = useState<CheckoutFormData>(INITIAL_FORM);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (bag.length > 0 && step === 'confirmed') {
      setStep('bag');
    }
  }, [bag.length, step]);

  const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping =
    subtotal === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shipping;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('bag');
      onClearLastOrder();
    }
    onClose();
  };

  const handleSubmitOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim() || !form.city.trim() || !form.address.trim()) {
      setFormError('Completa tu nombre, teléfono, ciudad y dirección para confirmar el pedido.');
      return;
    }
    setFormError('');
    onConfirmOrder(form);
    setForm(INITIAL_FORM);
    setStep('confirmed');
  };

  const getAvailableVariantStock = (entry: BagItem) => {
    const product = catalog.find((p) => p.id === entry.id);
    if (!product) return 0;
    return product.variants[entry.variantIdx]?.stock ?? 0;
  };

  return (
    <>
      <div
        id="bag-overlay"
        onClick={handleClose}
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-40 bg-light-on-surface/30 transition-opacity duration-200 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      <aside
        id="bag-drawer"
        aria-label="Bolsa de compras"
        aria-hidden={!isOpen}
        className={`fixed top-0 right-0 z-50 h-screen w-full max-w-md bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-lg shadow-xl transition-transform duration-200 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-md">
          <div className="flex flex-col">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              {step === 'bag' && 'Tu bolsa Alesha'}
              {step === 'checkout' && 'Datos de envío'}
              {step === 'confirmed' && 'Pedido confirmado'}
            </h2>
            <span className="font-label text-label-sm text-light-on-surface-variant" id="drawer-subtitle">
              {step === 'bag' && 'Las unidades se reservan de tu stock en vivo'}
              {step === 'checkout' && 'Verifica tu dirección antes de finalizar'}
              {step === 'confirmed' && 'Tu reserva fue descontada del inventario'}
            </span>
          </div>

          <button
            id="close-bag-btn"
            type="button"
            onClick={handleClose}
            aria-label="Cerrar bolsa"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container transition-colors duration-150 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {step === 'confirmed' && lastOrder ? (
          <>
            <div className="flex-1 overflow-y-auto flex flex-col gap-gutter-md">
              <div className="bg-success-container text-on-success-container rounded-lg p-gutter-md flex items-start gap-gutter-sm">
                <span className="material-symbols-outlined text-headline-md shrink-0" aria-hidden="true">
                  check_circle
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <p className="font-title text-title-md tabular-nums">
                    Pedido {lastOrder.orderNumber} recibido
                  </p>
                  <p className="font-body text-body-md">
                    Preparamos tu envío para {lastOrder.customer.fullName} en {lastOrder.customer.city}.
                  </p>
                </div>
              </div>

              <div className="bg-light-surface-container-low rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Resumen de entrega
                </span>
                <p className="font-body text-body-md text-light-on-surface">
                  {lastOrder.customer.address}, {lastOrder.customer.city}
                </p>
                <p className="font-label text-label-sm text-light-on-surface-variant">
                  Contacto: {lastOrder.customer.phone} ·{' '}
                  {lastOrder.customer.paymentMethod === 'contraentrega'
                    ? 'Pago contraentrega'
                    : 'Transferencia bancaria'}
                </p>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Piezas reservadas
                </span>
                {lastOrder.items.map((item) => (
                  <div
                    key={`${item.id}-${item.variantIdx}`}
                    className="flex items-center justify-between gap-gutter-md bg-light-surface-container-low p-gutter-sm rounded"
                  >
                    <div className="min-w-0">
                      <p className="font-title text-title-md text-light-on-surface truncate">
                        {item.name}
                      </p>
                      <p className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                        {item.variantLabel} × {item.qty}
                      </p>
                    </div>
                    <span className="font-label text-label-lg text-light-on-surface tabular-nums shrink-0">
                      {formatCOP(item.price * item.qty)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-light-outline-variant pt-gutter-md flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="font-body text-body-lg text-light-on-surface-variant">Total</span>
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                  {formatCOP(lastOrder.total)}
                </span>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150 cursor-pointer"
              >
                <span className="font-label text-label-lg">Seguir explorando</span>
              </button>
            </div>
          </>
        ) : step === 'checkout' && bag.length > 0 ? (
          <form onSubmit={handleSubmitOrder} className="flex-1 flex flex-col min-h-0 gap-gutter-md">
            <div className="flex-1 overflow-y-auto flex flex-col gap-gutter-md pr-gutter-xs">
              {formError && (
                <div
                  role="alert"
                  className="bg-light-error-container text-light-on-error-container rounded p-gutter-sm font-label text-label-sm"
                >
                  {formError}
                </div>
              )}

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface">
                  Nombre completo
                </span>
                <input
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Ej. Valentina Gómez"
                  className="w-full px-gutter-md py-gutter-sm rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-on-surface">
                    Teléfono / WhatsApp
                  </span>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="300 123 4567"
                    className="w-full px-gutter-md py-gutter-sm rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-on-surface">Ciudad</span>
                  <input
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="Medellín / Bogotá"
                    className="w-full px-gutter-md py-gutter-sm rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface">
                  Dirección de entrega
                </span>
                <input
                  type="text"
                  required
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="Calle, carrera, apartamento"
                  className="w-full px-gutter-md py-gutter-sm rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </label>

              <fieldset className="flex flex-col gap-gutter-xs">
                <legend className="font-label text-label-sm text-light-on-surface mb-gutter-xs">
                  Método de pago
                </legend>
                <div className="grid grid-cols-2 gap-gutter-sm">
                  {(
                    [
                      { value: 'contraentrega', label: 'Contraentrega' },
                      { value: 'transferencia', label: 'Transferencia' },
                    ] as const
                  ).map((method) => {
                    const selected = form.paymentMethod === method.value;
                    return (
                      <button
                        key={method.value}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setForm({ ...form, paymentMethod: method.value })}
                        className={`px-gutter-md py-gutter-sm rounded font-label text-label-sm transition-colors duration-150 cursor-pointer ${
                          selected
                            ? 'bg-light-primary text-light-on-primary'
                            : 'bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
                        }`}
                      >
                        {method.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface">
                  Nota para empaque o regalo (opcional)
                </span>
                <textarea
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Ej. Tarjeta con dedicatoria"
                  className="w-full px-gutter-md py-gutter-sm rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </label>
            </div>

            <div className="border-t border-light-outline-variant pt-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between text-light-on-surface-variant font-body text-body-md">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatCOP(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-body text-body-md">
                <span>Envío nacional</span>
                <span className="tabular-nums">
                  {shipping === 0 ? 'Gratis' : formatCOP(shipping)}
                </span>
              </div>
              <div className="flex items-center justify-between pt-gutter-xs">
                <span className="font-body text-body-lg text-light-on-surface">Total</span>
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                  {formatCOP(total)}
                </span>
              </div>

              <div className="flex items-center gap-gutter-sm pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container transition-colors duration-150 font-label text-label-lg cursor-pointer whitespace-nowrap"
                >
                  Volver
                </button>
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  <span className="font-label text-label-lg">Finalizar pedido</span>
                </button>
              </div>
            </div>
          </form>
        ) : (
          <>
            <div id="bag-items" className="flex-1 overflow-y-auto flex flex-col gap-gutter-md">
              {bag.length === 0 ? (
                <div className="py-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-headline-lg text-light-on-surface-variant"
                    aria-hidden="true"
                  >
                    shopping_bag
                  </span>
                  <p className="font-body text-body-md text-light-on-surface-variant text-balance">
                    Tu bolsa está vacía. Elige un collar o manilla para reservar stock.
                  </p>
                </div>
              ) : (
                <>
                  <div className="bg-light-surface-container-low rounded p-gutter-sm font-label text-label-sm text-light-on-surface-variant tabular-nums">
                    {remainingForFreeShipping === 0
                      ? 'Tu pedido aplica para envío nacional gratis.'
                      : `Agrega ${formatCOP(remainingForFreeShipping)} más para envío gratis.`}
                  </div>

                  {bag.map((entry, idx) => {
                    const remainingStock = getAvailableVariantStock(entry);
                    return (
                      <div
                        key={`${entry.id}-${entry.variantIdx}`}
                        className="flex items-center gap-gutter-md bg-light-surface-container-low p-gutter-sm rounded"
                      >
                        <div className="w-16 h-16 rounded overflow-hidden shrink-0 bg-light-surface-container">
                          <ResilientImage
                            src={entry.image}
                            alt={entry.name}
                            fallbackLabel={entry.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <p className="font-title text-title-md text-light-on-surface truncate">
                            {entry.name}
                          </p>
                          <p className="font-label text-label-sm text-light-on-surface-variant truncate">
                            {entry.variantLabel}
                          </p>
                          <div className="flex items-center gap-gutter-sm">
                            <p className="font-label text-label-lg text-light-primary tabular-nums">
                              {formatCOP(entry.price)}
                            </p>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(idx)}
                              className="font-label text-label-sm text-light-on-surface-variant hover:text-light-error transition-colors cursor-pointer"
                            >
                              Quitar
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center gap-gutter-xs shrink-0">
                          <button
                            type="button"
                            onClick={() => onDecrementItem(idx)}
                            aria-label={`Quitar una unidad de ${entry.name}`}
                            className="w-8 h-8 rounded-full bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container font-label text-label-lg transition-colors cursor-pointer"
                          >
                            -
                          </button>
                          <span className="font-mono text-mono-sm tabular-nums px-gutter-xs min-w-6 text-center">
                            {entry.qty}
                          </span>
                          <button
                            type="button"
                            disabled={remainingStock === 0}
                            onClick={() => onIncrementItem(idx)}
                            aria-label={`Agregar una unidad de ${entry.name}`}
                            className={`w-8 h-8 rounded-full font-label text-label-lg transition-colors ${
                              remainingStock === 0
                                ? 'bg-light-surface-container-high text-light-on-surface-variant cursor-not-allowed'
                                : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container cursor-pointer'
                            }`}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </>
              )}
            </div>

            <div className="border-t border-light-outline-variant pt-gutter-md flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="font-body text-body-lg text-light-on-surface-variant">Subtotal</span>
                <span
                  className="font-headline text-headline-md text-light-on-surface tabular-nums"
                  id="bag-subtotal"
                >
                  {formatCOP(subtotal)}
                </span>
              </div>
              <button
                id="checkout-btn"
                type="button"
                disabled={bag.length === 0}
                onClick={() => setStep('checkout')}
                className={`w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full transition-colors duration-150 ${
                  bag.length === 0
                    ? 'bg-light-surface-container-high text-light-on-surface-variant cursor-not-allowed'
                    : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container cursor-pointer'
                }`}
              >
                <span className="font-label text-label-lg">Confirmar pedido</span>
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}

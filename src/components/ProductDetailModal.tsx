import { useEffect } from 'react';
import { formatCOP } from '../data/catalog';
import { Product } from '../types';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onSelectVariant: (productId: string, variantIdx: number) => void;
  onAddToBag: (productId: string) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onSelectVariant,
  onAddToBag,
}: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const variant = product.variants[product.selectedVariant];
  const isOut = variant.stock === 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-light-on-surface/40"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-light-surface-container-lowest rounded-xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="md:col-span-6 bg-light-surface-container-low aspect-[4/3] md:aspect-auto md:min-h-[380px] relative">
          <ResilientImage
            src={product.image}
            alt={product.name}
            fallbackLabel={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="md:col-span-6 p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-start justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-sm text-light-on-surface-variant">
                <span className="font-mono text-mono-sm tabular-nums">{product.sku}</span>
                <span aria-hidden="true">·</span>
                <span className="font-label text-label-sm">{product.category}</span>
              </div>
              <h2
                id="pdp-modal-title"
                className="font-headline text-headline-md text-light-on-surface"
              >
                {product.name}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar detalle de producto"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container transition-colors duration-150 cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          <p className="font-headline text-headline-lg text-light-primary tabular-nums">
            {formatCOP(product.price)}
          </p>

          <p className="font-body text-body-md text-light-on-surface-variant">
            {product.description}
          </p>

          <div className="flex flex-col gap-gutter-xs border-t border-light-outline-variant pt-gutter-md">
            <span className="font-label text-label-sm text-light-on-surface">
              Acabado y medida
            </span>
            <div className="flex flex-wrap gap-gutter-xs">
              {product.variants.map((v, idx) => {
                const selected = idx === product.selectedVariant;
                return (
                  <button
                    key={v.label}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onSelectVariant(product.id, idx)}
                    className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
                    }`}
                  >
                    {v.label} ({v.stock})
                  </button>
                );
              })}
            </div>
            <p className="font-label text-label-sm text-light-on-surface-variant pt-gutter-xs tabular-nums">
              {variant.stock === 0
                ? 'Esta variante se encuentra agotada actualmente.'
                : variant.stock <= 3
                ? `Quedan solo ${variant.stock} unidades disponibles en taller.`
                : `${variant.stock} unidades listas para despacho inmediato.`}
            </p>
          </div>

          <div className="flex flex-col gap-gutter-xs bg-light-surface-container-low rounded p-gutter-md">
            <p className="font-body text-body-md text-light-on-surface">
              <strong className="font-label text-label-sm text-light-on-surface">Materiales: </strong>
              {product.materials}
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant">
              <strong className="font-label text-label-sm text-light-on-surface">Cuidado: </strong>
              {product.careNote}
            </p>
          </div>

          <div className="mt-auto pt-gutter-xs">
            <button
              type="button"
              disabled={isOut}
              onClick={() => {
                onAddToBag(product.id);
                onClose();
              }}
              className={`w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full transition-colors duration-150 whitespace-nowrap ${
                isOut
                  ? 'bg-light-surface-container-high text-light-on-surface-variant cursor-not-allowed'
                  : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container cursor-pointer'
              }`}
            >
              <span className="font-label text-label-lg">
                {isOut ? 'Agotado en esta variante' : 'Agregar a la bolsa'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

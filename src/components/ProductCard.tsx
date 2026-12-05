import { formatCOP } from '../data/catalog';
import { Product } from '../types';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  onSelectVariant: (productId: string, variantIdx: number) => void;
  onAddToBag: (productId: string) => void;
  onInspectProduct: (productId: string) => void;
}

function StockBadge({ stock }: { stock: number }) {
  if (stock === 0) {
    return (
      <span
        className="absolute top-gutter-sm left-gutter-sm inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-error-container text-light-on-error-container"
        role="status"
      >
        <span className="material-symbols-outlined text-label-sm" aria-hidden="true">
          block
        </span>
        <span className="font-label text-label-sm">Agotado</span>
      </span>
    );
  }

  if (stock <= 3) {
    return (
      <span
        className="absolute top-gutter-sm left-gutter-sm inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-warning-container text-on-warning-container tabular-nums"
        role="status"
      >
        <span className="material-symbols-outlined text-label-sm" aria-hidden="true">
          schedule
        </span>
        <span className="font-label text-label-sm">¡Últimas {stock}!</span>
      </span>
    );
  }

  return (
    <span
      className="absolute top-gutter-sm left-gutter-sm inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-success-container text-on-success-container tabular-nums"
      role="status"
    >
      <span className="material-symbols-outlined text-label-sm" aria-hidden="true">
        check_circle
      </span>
      <span className="font-label text-label-sm">{stock} disponibles</span>
    </span>
  );
}

export function ProductCard({
  product,
  onSelectVariant,
  onAddToBag,
  onInspectProduct,
}: ProductCardProps) {
  const variant = product.variants[product.selectedVariant];
  const isOut = variant.stock === 0;

  return (
    <article className="group flex flex-col bg-light-surface-container-lowest rounded-lg p-gutter-md gap-gutter-md h-full transition-transform duration-150 ease-out hover:-translate-y-0.5">
      <button
        type="button"
        onClick={() => onInspectProduct(product.id)}
        aria-label={`Ver detalle de ${product.name}`}
        className="relative overflow-hidden rounded bg-light-surface-container-low aspect-[4/3] w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
      >
        <ResilientImage
          src={product.image}
          alt={product.name}
          fallbackLabel={product.name}
          className="w-full h-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.02]"
        />
        <StockBadge stock={variant.stock} />
      </button>

      <header className="flex flex-col gap-gutter-xs">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
            {product.sku}
          </span>
          <span className="font-title text-title-md text-light-on-surface tabular-nums">
            {formatCOP(product.price)}
          </span>
        </div>

        <h3 className="font-title text-title-md text-light-on-surface">
          <button
            type="button"
            onClick={() => onInspectProduct(product.id)}
            className="text-left hover:text-light-primary transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
          >
            {product.name}
          </button>
        </h3>

        <p className="font-body text-body-md text-light-on-surface-variant">
          {product.description}
        </p>
      </header>

      <div className="flex flex-wrap gap-gutter-xs" role="group" aria-label={`Variantes de ${product.name}`}>
        {product.variants.map((v, idx) => {
          const selected = idx === product.selectedVariant;
          return (
            <button
              key={v.label}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelectVariant(product.id, idx)}
              className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                selected
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
              }`}
            >
              {v.label}
            </button>
          );
        })}
      </div>

      <footer className="mt-auto pt-gutter-xs">
        <button
          type="button"
          disabled={isOut}
          onClick={() => onAddToBag(product.id)}
          className={`w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full transition-colors duration-150 ease-out whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
            isOut
              ? 'bg-light-surface-container-high text-light-on-surface-variant cursor-not-allowed'
              : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container cursor-pointer'
          }`}
        >
          <span className="font-label text-label-lg">
            {isOut ? 'Agotado en esta variante' : 'Agregar a la bolsa'}
          </span>
        </button>
      </footer>
    </article>
  );
}

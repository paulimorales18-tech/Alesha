import { CategoryFilter, Product } from '../types';
import { ProductCard } from './ProductCard';

interface CatalogSectionProps {
  products: Product[];
  totalCatalogCount: number;
  activeCategory: CategoryFilter;
  onSelectCategory: (category: CategoryFilter) => void;
  stockOnly: boolean;
  onToggleStockOnly: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onResetFilters: () => void;
  onSelectVariant: (productId: string, variantIdx: number) => void;
  onAddToBag: (productId: string) => void;
  onInspectProduct: (productId: string) => void;
}

export function CatalogSection({
  products,
  totalCatalogCount,
  activeCategory,
  onSelectCategory,
  stockOnly,
  onToggleStockOnly,
  searchQuery,
  onSearchChange,
  onResetFilters,
  onSelectVariant,
  onAddToBag,
  onInspectProduct,
}: CatalogSectionProps) {
  return (
    <section id="catalogo" className="flex flex-col gap-gutter-lg">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-headline-lg text-light-on-surface">
            Catálogo en vivo
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant" id="results-summary">
            Mostrando {products.length} de {totalCatalogCount} diseños · Inventario en vivo
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-sm">
          {/* Mobile search field */}
          <label className="relative sm:hidden">
            <span className="sr-only">Buscar collar, manilla o SKU</span>
            <span
              className="material-symbols-outlined text-title-md text-light-on-surface-variant absolute left-gutter-md top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar pieza o SKU"
              className="w-full pl-10 pr-gutter-md py-gutter-sm rounded-full bg-light-surface-container-low border-0 text-light-on-surface placeholder:text-light-on-surface-variant font-label text-label-sm focus:outline-none focus:ring-2 focus:ring-light-primary"
            />
          </label>

          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="group"
            aria-label="Filtros de catálogo"
          >
            {(
              [
                { value: 'todos', label: 'Todos' },
                { value: 'Collares', label: 'Collares' },
                { value: 'Manillas', label: 'Manillas' },
              ] as const
            ).map((filterItem) => {
              const isSelected = activeCategory === filterItem.value;
              return (
                <button
                  key={filterItem.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectCategory(filterItem.value)}
                  className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full transition-colors duration-150 ease-out cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  <span className="font-label text-label-lg">{filterItem.label}</span>
                </button>
              );
            })}

            <button
              id="stock-only-btn"
              type="button"
              aria-pressed={stockOnly}
              onClick={onToggleStockOnly}
              className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full transition-colors duration-150 ease-out cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                stockOnly
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
              }`}
            >
              <span
                className={`material-symbols-outlined text-label-lg ${
                  stockOnly ? 'text-light-on-primary' : 'text-success'
                }`}
                aria-hidden="true"
              >
                check_circle
              </span>
              <span className="font-label text-label-lg">Solo en stock</span>
            </button>
          </div>
        </div>
      </div>

      <div id="product-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
        {products.length === 0 ? (
          <div className="col-span-full bg-light-surface-container-low rounded-lg p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
            <span
              className="material-symbols-outlined text-headline-lg text-light-on-surface-variant"
              aria-hidden="true"
            >
              inventory_2
            </span>
            <h3 className="font-title text-title-md text-light-on-surface">
              No hay piezas con ese filtro
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Prueba cambiando la categoría o mostrando también piezas agotadas.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-gutter-xs inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150 font-label text-label-lg cursor-pointer"
            >
              Ver todo el catálogo
            </button>
          </div>
        ) : (
          products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectVariant={onSelectVariant}
              onAddToBag={onAddToBag}
              onInspectProduct={onInspectProduct}
            />
          ))
        )}
      </div>
    </section>
  );
}

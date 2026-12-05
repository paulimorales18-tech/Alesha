import { CategoryFilter } from '../types';

interface HeaderProps {
  activeCategory: CategoryFilter;
  onSelectCategory: (category: CategoryFilter) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  totalStock: number;
  bagCount: number;
  onOpenBag: () => void;
}

export function Header({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  totalStock,
  bagCount,
  onOpenBag,
}: HeaderProps) {
  const handleNavClick = (category: CategoryFilter) => {
    onSelectCategory(category);
    const catalogEl = document.getElementById('catalogo');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-lg">
        <div className="flex items-center gap-gutter-lg">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-gutter-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded"
          >
            <span className="font-display text-headline-lg text-light-primary tracking-tight">
              Alesha
            </span>
          </a>

          <nav aria-label="Categorías principales" className="hidden md:flex items-center gap-gutter-md">
            {(
              [
                { value: 'todos', label: 'Catálogo' },
                { value: 'Collares', label: 'Collares' },
                { value: 'Manillas', label: 'Manillas' },
              ] as const
            ).map((item) => {
              const isActive = activeCategory === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => handleNavClick(item.value)}
                  className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded ${
                    isActive
                      ? 'text-light-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-gutter-md flex-1 max-w-md justify-end">
          <label className="relative flex-1 hidden sm:block">
            <span className="sr-only">Buscar collar, manilla o SKU</span>
            <span
              className="material-symbols-outlined text-title-md text-light-on-surface-variant absolute left-gutter-md top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              id="search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar pieza o SKU (ej. AL-COL-01)"
              className="w-full pl-10 pr-gutter-md py-gutter-sm rounded-full bg-light-surface-container-low border-0 text-light-on-surface placeholder:text-light-on-surface-variant font-label text-label-sm focus:outline-none focus:ring-2 focus:ring-light-primary"
            />
          </label>

          <div
            className="hidden lg:flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low tabular-nums whitespace-nowrap shrink-0"
            role="status"
            aria-label="Inventario sincronizado"
          >
            <span
              className="inline-block w-2 h-2 rounded-full bg-success"
              aria-hidden="true"
            />
            <span className="font-label text-label-sm text-light-on-surface">
              {totalStock} {totalStock === 1 ? 'unidad' : 'unidades'} en stock
            </span>
          </div>

          <button
            id="open-bag-btn"
            type="button"
            onClick={onOpenBag}
            aria-label={`Abrir bolsa de compras (${bagCount} artículos)`}
            className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150 ease-out cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              shopping_bag
            </span>
            <span className="font-label text-label-lg">Bolsa</span>
            <span
              id="bag-count-badge"
              className="inline-flex items-center justify-center min-w-6 h-6 px-gutter-xs rounded-full bg-light-surface-container-lowest text-light-primary tabular-nums"
            >
              <span className="font-label text-label-sm">{bagCount}</span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { BagDrawer } from './components/BagDrawer';
import { CatalogSection } from './components/CatalogSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductDetailModal } from './components/ProductDetailModal';
import {
  FREE_SHIPPING_THRESHOLD,
  INITIAL_CATALOG,
  STANDARD_SHIPPING_FEE,
} from './data/catalog';
import {
  BagItem,
  CategoryFilter,
  CheckoutFormData,
  OrderReceipt,
  Product,
} from './types';

const STORAGE_KEY_CATALOG = 'alesha_catalog_v1';
const STORAGE_KEY_BAG = 'alesha_bag_v1';

function cloneInitialCatalog(): Product[] {
  return INITIAL_CATALOG.map((item) => ({
    ...item,
    variants: item.variants.map((v) => ({ ...v })),
  }));
}

function loadStoredCatalog(): Product[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CATALOG);
    if (!raw) return cloneInitialCatalog();
    const parsed = JSON.parse(raw) as Product[];
    if (!Array.isArray(parsed) || parsed.length !== INITIAL_CATALOG.length) {
      return cloneInitialCatalog();
    }
    return parsed;
  } catch {
    return cloneInitialCatalog();
  }
}

function loadStoredBag(): BagItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_BAG);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as BagItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [catalog, setCatalog] = useState<Product[]>(loadStoredCatalog);
  const [bag, setBag] = useState<BagItem[]>(loadStoredBag);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('todos');
  const [stockOnly, setStockOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [inspectedProductId, setInspectedProductId] = useState<string | null>(null);
  const [lastOrder, setLastOrder] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_CATALOG, JSON.stringify(catalog));
    } catch {
      // Ignore storage quota errors
    }
  }, [catalog]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_BAG, JSON.stringify(bag));
    } catch {
      // Ignore storage quota errors
    }
  }, [bag]);

  const totalStock = useMemo(
    () =>
      catalog.reduce(
        (acc, item) => acc + item.variants.reduce((sum, v) => sum + v.stock, 0),
        0
      ),
    [catalog]
  );

  const bagCount = useMemo(
    () => bag.reduce((acc, item) => acc + item.qty, 0),
    [bag]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return catalog.filter((item) => {
      const matchesCategory = activeCategory === 'todos' || item.category === activeCategory;
      const currentStock = item.variants[item.selectedVariant]?.stock ?? 0;
      const matchesStock = !stockOnly || currentStock > 0;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCategory && matchesStock && matchesSearch;
    });
  }, [catalog, activeCategory, stockOnly, searchQuery]);

  const inspectedProduct = useMemo(
    () => catalog.find((p) => p.id === inspectedProductId) ?? null,
    [catalog, inspectedProductId]
  );

  const handleSelectVariant = (productId: string, variantIdx: number) => {
    setCatalog((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, selectedVariant: variantIdx } : item
      )
    );
  };

  const handleAddToBag = (productId: string) => {
    const target = catalog.find((p) => p.id === productId);
    if (!target) return;
    const variantIdx = target.selectedVariant;
    const variant = target.variants[variantIdx];
    if (!variant || variant.stock <= 0) return;

    setCatalog((prev) =>
      prev.map((item) => {
        if (item.id !== productId) return item;
        return {
          ...item,
          variants: item.variants.map((v, idx) =>
            idx === variantIdx ? { ...v, stock: Math.max(0, v.stock - 1) } : v
          ),
        };
      })
    );

    setBag((prev) => {
      const existingIdx = prev.findIndex(
        (entry) => entry.id === productId && entry.variantIdx === variantIdx
      );
      if (existingIdx !== -1) {
        return prev.map((entry, idx) =>
          idx === existingIdx ? { ...entry, qty: entry.qty + 1 } : entry
        );
      }
      return [
        ...prev,
        {
          id: target.id,
          variantIdx,
          sku: target.sku,
          name: target.name,
          variantLabel: variant.label,
          price: target.price,
          image: target.image,
          qty: 1,
        },
      ];
    });

    setLastOrder(null);
    setIsBagOpen(true);
  };

  const handleIncrementBagItem = (bagIdx: number) => {
    const entry = bag[bagIdx];
    if (!entry) return;
    const product = catalog.find((p) => p.id === entry.id);
    const variant = product?.variants[entry.variantIdx];
    if (!variant || variant.stock <= 0) return;

    setCatalog((prev) =>
      prev.map((item) => {
        if (item.id !== entry.id) return item;
        return {
          ...item,
          variants: item.variants.map((v, idx) =>
            idx === entry.variantIdx ? { ...v, stock: Math.max(0, v.stock - 1) } : v
          ),
        };
      })
    );

    setBag((prev) =>
      prev.map((item, idx) => (idx === bagIdx ? { ...item, qty: item.qty + 1 } : item))
    );
  };

  const handleDecrementBagItem = (bagIdx: number) => {
    const entry = bag[bagIdx];
    if (!entry) return;

    setCatalog((prev) =>
      prev.map((item) => {
        if (item.id !== entry.id) return item;
        return {
          ...item,
          variants: item.variants.map((v, idx) =>
            idx === entry.variantIdx ? { ...v, stock: v.stock + 1 } : v
          ),
        };
      })
    );

    setBag((prev) =>
      prev
        .map((item, idx) => (idx === bagIdx ? { ...item, qty: item.qty - 1 } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveBagItem = (bagIdx: number) => {
    const entry = bag[bagIdx];
    if (!entry) return;

    setCatalog((prev) =>
      prev.map((item) => {
        if (item.id !== entry.id) return item;
        return {
          ...item,
          variants: item.variants.map((v, idx) =>
            idx === entry.variantIdx ? { ...v, stock: v.stock + entry.qty } : v
          ),
        };
      })
    );

    setBag((prev) => prev.filter((_, idx) => idx !== bagIdx));
  };

  const handleShowAvailableOnly = () => {
    setStockOnly(true);
    const catalogEl = document.getElementById('catalogo');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleResetFilters = () => {
    setActiveCategory('todos');
    setStockOnly(false);
    setSearchQuery('');
  };

  const handleConfirmOrder = (customer: CheckoutFormData): OrderReceipt => {
    const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);
    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
    const receipt: OrderReceipt = {
      orderNumber: `AL-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      customer,
      items: bag.map((item) => ({ ...item })),
      subtotal,
      shipping,
      total: subtotal + shipping,
    };
    setLastOrder(receipt);
    setBag([]);
    return receipt;
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        totalStock={totalStock}
        bagCount={bagCount}
        onOpenBag={() => setIsBagOpen(true)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-page-margin py-gutter-xl flex flex-col gap-section">
        <Hero onShowAvailableOnly={handleShowAvailableOnly} />

        <CatalogSection
          products={filteredProducts}
          totalCatalogCount={catalog.length}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          stockOnly={stockOnly}
          onToggleStockOnly={() => setStockOnly((prev) => !prev)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onResetFilters={handleResetFilters}
          onSelectVariant={handleSelectVariant}
          onAddToBag={handleAddToBag}
          onInspectProduct={(productId) => setInspectedProductId(productId)}
        />
      </main>

      <Footer />

      <BagDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        bag={bag}
        catalog={catalog}
        onIncrementItem={handleIncrementBagItem}
        onDecrementItem={handleDecrementBagItem}
        onRemoveItem={handleRemoveBagItem}
        onConfirmOrder={handleConfirmOrder}
        lastOrder={lastOrder}
        onClearLastOrder={() => setLastOrder(null)}
      />

      <ProductDetailModal
        product={inspectedProduct}
        onClose={() => setInspectedProductId(null)}
        onSelectVariant={handleSelectVariant}
        onAddToBag={handleAddToBag}
      />
    </div>
  );
}

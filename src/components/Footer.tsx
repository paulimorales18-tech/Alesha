export function Footer() {
  return (
    <footer className="bg-light-surface-container-low border-t border-light-outline-variant mt-section">
      <div className="max-w-7xl mx-auto px-page-margin py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <span className="font-display text-headline-md text-light-primary">Alesha</span>
          <span className="font-body text-body-md text-light-on-surface-variant">
            Collares y manillas hechos para durar.
          </span>
        </div>
        <span className="font-label text-label-sm text-light-on-surface-variant">
          Envíos a todo el país · Inventario sincronizado
        </span>
      </div>
    </footer>
  );
}

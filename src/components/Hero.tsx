import { HERO_IMAGE_URL } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onShowAvailableOnly: () => void;
}

export function Hero({ onShowAvailableOnly }: HeroProps) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center bg-light-surface-container-low rounded-xl p-gutter-lg lg:p-gutter-xl">
      <div className="lg:col-span-6 flex flex-col gap-gutter-md">
        <div className="inline-flex items-center gap-gutter-xs self-start px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest">
          <span
            className="material-symbols-outlined text-label-sm text-success"
            aria-hidden="true"
          >
            inventory_2
          </span>
          <span className="font-label text-label-sm text-light-on-surface whitespace-nowrap">
            Stock verificado en tiempo real
          </span>
        </div>

        <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-light-on-surface text-balance">
          Collares y manillas con alma artesanal
        </h1>

        <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
          Piezas bañadas en oro de 18k, perlas barrocas y seda trenzada. Consulta las unidades
          disponibles por acabado antes de agregar a tu bolsa.
        </p>

        <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
          <a
            href="#catalogo"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150 ease-out whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="font-label text-label-lg">Explorar colección</span>
          </a>

          <button
            id="hero-available-btn"
            type="button"
            onClick={onShowAvailableOnly}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container transition-colors duration-150 ease-out cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="font-label text-label-lg">Ver solo disponibles</span>
          </button>
        </div>
      </div>

      <div className="lg:col-span-6">
        <div className="overflow-hidden rounded-lg aspect-[16/9] bg-light-surface-container">
          <ResilientImage
            src={HERO_IMAGE_URL}
            alt="Collares en oro de 18k y manillas artesanales de Alesha sobre piedra travertino"
            fallbackLabel="Colección Alesha Oro 18k"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

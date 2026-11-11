import { useRef } from "react";
import { realOffersList, redirects, type RealOffer } from "../data/config";
import { StarIcon } from "./Icons";

interface RealOffersCarouselProps {
  onCtaClick?: (offer?: RealOffer) => void;
  offers?: RealOffer[];
}

export function RealOffersCarousel({
  onCtaClick,
  offers = realOffersList,
}: RealOffersCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(".offer-card");
    const step = card
      ? card.getBoundingClientRect().width + 12
      : track.clientWidth * 0.8;
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({
      left: direction * step,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      className="real-offers-section"
      aria-labelledby="real-offers-heading"
    >
      <div className="real-offers__header">
        <div className="real-offers__title-group">
          <div className="real-offers__kicker">OFERTAS REAIS DO GRUPO</div>
          <h2 id="real-offers-heading" className="real-offers__title">
            Últimas promoções enviadas
          </h2>
          <p className="real-offers__subtitle">
            Curadoria diária com cupons verificados e descontos reais
          </p>
        </div>

        <div className="real-offers__nav">
          <button
            type="button"
            className="real-offers__nav-btn real-offers__nav-btn--prev"
            aria-label="Oferta anterior"
            onClick={() => scrollByCard(-1)}
          >
            <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
              <path
                fillRule="evenodd"
                d="M6.22 3.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L9.94 8 6.22 4.28a.75.75 0 0 1 0-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </button>
          <button
            type="button"
            className="real-offers__nav-btn"
            aria-label="Próxima oferta"
            onClick={() => scrollByCard(1)}
          >
            <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
              <path
                fillRule="evenodd"
                d="M6.22 3.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L9.94 8 6.22 4.28a.75.75 0 0 1 0-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="real-offers__track"
        role="region"
        aria-label={`Ofertas reais do grupo, ${offers.length} promoções`}
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            scrollByCard(1);
          } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            scrollByCard(-1);
          }
        }}
      >
        {offers.map((offer, index) => (
          <a
            key={offer.id}
            href={redirects.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="offer-card"
            onClick={() => onCtaClick?.(offer)}
          >
            {/* Imagem do produto com tags */}
            <div className="offer-card__media">
              <img
                src={offer.image}
                alt=""
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                {...(index === 0 ? { fetchpriority: "high" } : {})}
                className="offer-card__image"
                width={280}
                height={200}
              />
              <div className="offer-card__badges-overlay">
                <span className="offer-card__discount-badge">
                  {offer.discount}
                </span>
                <span className="offer-card__store-badge">
                  {offer.store}
                </span>
              </div>
            </div>

            {/* Dados e Preços */}
            <div className="offer-card__body">
              <span className="offer-card__curation-tag">
                {offer.badge}
              </span>

              <h3 className="offer-card__title" title={offer.title}>
                {offer.title}
              </h3>

              {offer.rating && (
                <div className="offer-card__rating">
                  <span className="offer-card__star-icon" aria-hidden="true">
                    <StarIcon size={12} />
                  </span>
                  <span className="offer-card__rating-text">
                    {offer.rating}
                  </span>
                </div>
              )}

              <div className="offer-card__pricing">
                <del className="offer-card__old-price">
                  De {offer.oldPrice}
                </del>
                <div className="offer-card__current-price-row">
                  <span className="offer-card__price-prefix">Por</span>
                  <span className="offer-card__current-price">
                    {offer.currentPrice}
                  </span>
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

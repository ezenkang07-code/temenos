import { Fragment } from 'react';
import './LodgeCard.css';

export interface LodgeCardProps {
  imageSrc: string;
  imageAlt: string;
  title: string;
  features: readonly string[];
  price: string;
  viewMoreLabel?: string;
  reserveLabel?: string;
  className?: string;
  onViewMore?: () => void;
  onReserve?: () => void;
}

export function LodgeCard({
  imageSrc,
  imageAlt,
  title,
  features,
  price,
  viewMoreLabel = 'view more →',
  reserveLabel = '예약하기',
  className = '',
  onViewMore,
  onReserve,
}: LodgeCardProps) {
  const classes = className
    ? `commons-lodge-card ${className}`
    : 'commons-lodge-card';

  return (
    <article className={classes}>
      <div className="commons-lodge-card__media">
        <div className="commons-lodge-card__media-inner">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="commons-lodge-card__img"
          />
        </div>
      </div>

      <div className="commons-lodge-card__body">
        <div className="commons-lodge-card__top-row">
          <h3 className="commons-lodge-card__title aboreto-regular">{title}</h3>
          <button
            type="button"
            className="commons-lodge-card__view-more"
            onClick={onViewMore}
          >
            {viewMoreLabel}
          </button>
        </div>

        <div className="commons-lodge-card__info-row">
          <div className="commons-lodge-card__features">
            {features.map((feature, index) => (
              <Fragment key={feature}>
                {index > 0 && <span aria-hidden="true">|</span>}
                <span>{feature}</span>
              </Fragment>
            ))}
          </div>
          <span className="commons-lodge-card__price">{price}</span>
        </div>

        <button
          type="button"
          className="commons-lodge-card__reserve-btn"
          onClick={onReserve}
        >
          {reserveLabel}
        </button>
      </div>
    </article>
  );
}

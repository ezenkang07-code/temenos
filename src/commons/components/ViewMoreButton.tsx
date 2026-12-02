import type { MouseEventHandler } from 'react';
import './ViewMoreButton.css';

export interface ViewMoreButtonProps {
  label?: string;
  href?: string;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
}

export function ViewMoreButton({
  label = 'View more',
  href,
  className = '',
  onClick,
}: ViewMoreButtonProps) {
  const classes = className ? `commons-view-more ${className}` : 'commons-view-more';
  const content = (
    <>
      <span className="commons-view-more__label">{label}</span>
      <img
        src="/icons/btn-arrow.svg"
        alt=""
        aria-hidden="true"
        className="commons-view-more__icon"
      />
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} onClick={onClick}>
      {content}
    </button>
  );
}

import React from 'react';

export const Card = ({
  children,
  header,
  footer,
  className = '',
  hoverable = false,
  clickable = false,
  onClick,
}) => {
  const hoverClass = hoverable ? 'hover:shadow-lg hover:border-primary-500 cursor-pointer' : '';
  const clickClass = clickable ? 'cursor-pointer' : '';

  return (
    <div
      className={`bg-dark-surface border border-dark-border rounded-lg p-4 transition-all duration-200 ${hoverClass} ${clickClass} ${className}`}
      onClick={onClick}
      role={clickable ? 'button' : undefined}
      tabIndex={clickable ? 0 : undefined}
      onKeyPress={clickable ? (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onClick?.();
        }
      } : undefined}
    >
      {header && (
        <div className="border-b border-dark-border pb-4 mb-4">
          {typeof header === 'string' ? (
            <h3 className="text-lg font-semibold text-dark-text">{header}</h3>
          ) : (
            header
          )}
        </div>
      )}

      <div>{children}</div>

      {footer && (
        <div className="border-t border-dark-border pt-4 mt-4">
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;

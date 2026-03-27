import React from 'react';

export const Input = React.forwardRef(({
  label,
  error,
  helpText,
  fullWidth = true,
  size = 'md',
  type = 'text',
  className = '',
  ...props
}, ref) => {
  const sizeStyles = {
    sm: 'px-2 py-1 text-sm',
    md: 'px-3 py-2 text-base',
    lg: 'px-4 py-3 text-lg',
  };

  const baseStyles = `w-full bg-dark-surface border rounded-md text-dark-text placeholder-dark-text-muted transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed ${sizeStyles[size]}`;

  const borderColor = error
    ? 'border-error focus:ring-error'
    : 'border-dark-border';

  const inputClass = `${baseStyles} ${borderColor} ${className}`;

  return (
    <div className={fullWidth ? 'w-full' : ''}>
      {label && (
        <label className="block text-sm font-medium text-dark-text mb-2">
          {label}
        </label>
      )}
      <input
        ref={ref}
        type={type}
        className={inputClass}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-error">{error}</p>
      )}
      {helpText && !error && (
        <p className="mt-1 text-sm text-dark-text-muted">{helpText}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;

import React from 'react';

const VARIANT_CLASSES = {
  primary:
    'bg-electric text-white border border-electric hover:bg-electric-hover hover:border-electric-hover hover:shadow-glow-blue',
  secondary:
    'bg-surface text-ink border border-border hover:border-cyan/60 hover:bg-surface-hover hover:text-white',
  soft:
    'bg-electric/15 text-cyan border border-electric/30 hover:bg-electric hover:text-white hover:border-electric',
  ghost:
    'bg-transparent text-ink border border-transparent hover:bg-surface',
  link:
    'bg-transparent text-cyan border-b border-cyan/40 rounded-none px-0 py-0.5 hover:text-white hover:border-cyan',
};

const SIZE_CLASSES = {
  sm: 'text-[0.8125rem] px-4 py-2 gap-1.5',
  md: 'text-sm px-5 py-2.5 gap-2',
  lg: 'text-[0.9375rem] px-6 py-3 gap-2',
};

/**
 * Reusable button & link-button primitive in the dark electric blue & cyan palette.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  iconLeft: IconLeft,
  iconRight: IconRight,
  className = '',
  type = 'button',
  disabled = false,
  ...props
}) {
  const isLinkVariant = variant === 'link';

  const baseClasses = [
    'inline-flex items-center justify-center whitespace-nowrap shrink-0 font-medium tracking-[-0.005em]',
    'transition-all duration-200 select-none',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-canvas',
    isLinkVariant ? '' : 'rounded-md',
    disabled ? 'opacity-50 pointer-events-none' : 'cursor-pointer',
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    isLinkVariant ? 'text-sm gap-1.5' : SIZE_CLASSES[size] || SIZE_CLASSES.md,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const iconSize = size === 'sm' ? 14 : 16;

  const content = (
    <>
      {IconLeft && <IconLeft size={iconSize} strokeWidth={1.75} aria-hidden="true" />}
      <span>{children}</span>
      {IconRight && <IconRight size={iconSize} strokeWidth={1.75} aria-hidden="true" />}
    </>
  );

  if (href) {
    const isExternal = href.startsWith('http');
    return (
      <a
        href={href}
        className={baseClasses}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} disabled={disabled} className={baseClasses} {...props}>
      {content}
    </button>
  );
}

export default Button;

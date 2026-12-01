import React from 'react';

/**
 * Consistent horizontal layout container with editorial max-width and responsive gutters.
 */
export function Container({ as: Component = 'div', className = '', children, ...props }) {
  return (
    <Component
      className={['mx-auto w-full max-w-content px-6 sm:px-8 lg:px-12', className]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </Component>
  );
}

export default Container;

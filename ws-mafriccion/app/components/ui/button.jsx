'use client';

export function Button({ children, className = '', variant = 'default', ...props }) {
  const base =
    'inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2';
  const variants = {
    default: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
    outline:
      'border border-blue-600 text-blue-600 hover:bg-blue-50 focus:ring-blue-400',
    ghost: 'text-white hover:text-blue-300',
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

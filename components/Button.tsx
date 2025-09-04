
import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  icon,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-orbitron tracking-wider border-2 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed group';

  const variantStyles = {
    primary: 'bg-cyan-400/80 border-cyan-400 text-black hover:bg-cyan-400 hover:shadow-[0_0_15px_rgba(0,255,255,0.5)] focus:ring-cyan-500',
    secondary: 'bg-purple-500/30 border-purple-500 text-purple-300 hover:bg-purple-500/50 hover:text-white focus:ring-purple-500',
    danger: 'bg-red-500/30 border-red-500 text-red-300 hover:bg-red-500/50 hover:text-white focus:ring-red-500',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'py-3 px-5 text-sm',
    lg: 'py-4 px-6 text-lg',
  };

  const fullWidthStyles = fullWidth ? 'w-full' : '';

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${fullWidthStyles} ${className}`}
      {...props}
    >
      {icon && <span className="mr-2 -ml-1 h-5 w-5">{icon}</span>}
      {children}
    </button>
  );
};

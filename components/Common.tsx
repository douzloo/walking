import React, { useId } from 'react';

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' | 'danger', fullWidth?: boolean }> = ({ 
  className = '', variant = 'primary', fullWidth = false, children, ...props 
}) => {
  // Added visible focus rings and improved contrast
  const baseStyles = "px-6 py-3 font-display font-bold tracking-wide transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed uppercase text-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-black rounded-sm";
  const variants = {
    primary: "bg-brand-accent text-brand-black hover:bg-white hover:text-black border border-transparent",
    secondary: "bg-brand-black text-white hover:bg-gray-800",
    outline: "border-2 border-brand-black text-brand-black hover:bg-brand-black hover:text-white",
    danger: "bg-red-600 text-white hover:bg-red-700"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label?: string }> = ({ label, id, className = '', ...props }) => {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className="flex flex-col gap-1 w-full">
      {/* Changed text-gray-500 to text-gray-700 for better contrast (WCAG AA compliant) */}
      {label && <label htmlFor={inputId} className="text-xs font-bold uppercase tracking-wider text-gray-700">{label}</label>}
      <input 
        id={inputId}
        className={`border-b-2 border-gray-200 py-2 bg-transparent focus:border-brand-black focus:outline-none focus:ring-2 focus:ring-brand-accent/50 rounded-sm transition-all ${className}`}
        {...props}
      />
    </div>
  );
};

export const Badge: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="bg-brand-accent text-brand-black text-xs font-bold px-2 py-1 uppercase tracking-wider">
    {children}
  </span>
);
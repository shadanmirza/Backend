import React from 'react';

export default function Button({
  children,
  type = 'button',
  disabled,
  loading,
  variant = 'primary',
  className,
  ...props
}) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-gradient-to-r from-indigo-600 via-purple-600 to-rose-600 text-white shadow-lg shadow-indigo-500/25 focus:ring-indigo-500 hover:from-indigo-500 hover:via-purple-500 hover:to-rose-500",
    secondary:
      "bg-slate-800 border border-slate-600 text-slate-300 focus:ring-slate-500 hover:bg-slate-700 hover:border-slate-500",
    outline:
      "border border-slate-600 bg-transparent text-slate-400 focus:ring-slate-500 hover:bg-slate-800 hover:text-slate-200",
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`${base} ${variants[variant]} ${className || ''}`}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          {children}
        </span>
      ) : (
        children
      )}
    </button>
  );
}

import React from 'react';

export default function Input({
  id,
  label,
  type = 'text',
  name,
  value,
  onChange,
  placeholder,
  error,
  className,
  disabled,
  required,
}) {
  return (
    <div className="mb-4 space-y-1.5">
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-semibold text-slate-300 tracking-wide uppercase"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        className={`block w-full rounded-xl border border-slate-700 bg-slate-800/60 px-5 py-3.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500/60 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed ${error ? 'border-rose-500 focus:ring-rose-500' : ''} ${className || ''}`}
      />
      {error && <p className="text-xs font-medium text-rose-400">{error}</p>}
    </div>
  );
}

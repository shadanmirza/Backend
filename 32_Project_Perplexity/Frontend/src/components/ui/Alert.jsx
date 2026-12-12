import React from 'react';

export default function Alert({ children, type = 'error', className }) {
  const variants = {
    error:
      "bg-rose-500/10 border border-rose-500/30 text-rose-300",
    success:
      "bg-emerald-500/10 border border-emerald-500/30 text-emerald-300",
    info:
      "bg-indigo-500/10 border border-indigo-500/30 text-indigo-300",
  };

  return (
    <div
      className={`rounded-xl p-4 text-sm border ${variants[type]} ${className || ''}`}
    >
      {children}
    </div>
  );
}

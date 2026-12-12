import React from 'react';

export default function Card({ children, className }) {
  return (
    <div
      className={`relative bg-slate-900/60 backdrop-blur-xl border border-slate-700/60 rounded-3xl shadow-2xl p-8 ${className || ''}`}
    >
      {children}
    </div>
  );
}

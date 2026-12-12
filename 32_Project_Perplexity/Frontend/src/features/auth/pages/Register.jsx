import React from 'react';
import { useNavigate } from 'react-router';
import RegisterForm from '../ui/RegisterForm';

export default function RegisterPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-linear-to-br from-slate-950 via-slate-900 to-indigo-900 px-4 py-12">
      <div className="w-full max-w-sm">
        <RegisterForm onLogin={() => navigate('/login')} />
      </div>
    </div>
  );
}


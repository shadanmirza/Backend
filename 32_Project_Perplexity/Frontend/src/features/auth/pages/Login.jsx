import React from 'react';
import { useNavigate } from 'react-router';
import LoginForm from '../ui/LoginForm';

export default function LoginPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-linear-to-br from-slate-950 via-slate-900 to-indigo-900 px-4 py-12">
      <div className="w-full max-w-sm">
        <LoginForm onRegister={() => navigate('/register')} />
      </div>
    </div>
  );
}

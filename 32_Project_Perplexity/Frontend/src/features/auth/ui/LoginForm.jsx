import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { useAuth } from '../hook/useAuth';
import { setError } from '../auth.slice';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Card from '../../../components/ui/Card';
import Alert from '../../../components/ui/Alert';

export default function LoginForm({ onRegister }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { handleLogin } = useAuth();
  const { user, loading, error } = useSelector((state) => state.auth);

  // Two-way binding state variable
  const [formData, setFormData] = useState({
    identifier: '',
    password: '',
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ text: '', type: 'error' });

  // Clear any stale Redux error when the form unmounts
  useEffect(() => {
    return () => {
      dispatch(setError(null));
    };
  }, [dispatch]);

  // Redirect home once login succeeds and the user is stored in Redux
  // useEffect(() => {
  //   if (user) {
  //     setMessage({ text: 'Login successful! Redirecting...', type: 'success' });
  //     const timer = setTimeout(() => navigate('/'), 1200);
  //     return () => clearTimeout(timer);
  //   }
  // }, [user, navigate]);

  if (!loading && user) {
    return navigate("/")
  }

  // Handles input changes and keeps state in sync (two-way binding)
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field-specific error as the user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // Form submission handler that calls the backend login API via the useAuth hook
  const handleSubmitForm = async (e) => {
    e.preventDefault();
    setMessage({ text: '', type: 'error' });

    // Client-side validation
    if (!formData.identifier.trim()) {
      setErrors((prev) => ({ ...prev, identifier: 'Username or email is required' }));
    }
    if (!formData.password) {
      setErrors((prev) => ({ ...prev, password: 'Password is required' }));
    }
    if (Object.keys(errors).length > 0) return;

    await handleLogin({
      identifier: formData.identifier.trim(),
      password: formData.password,
    });
    // Redirect is handled by the useEffect watching `user` in Redux state
  };

  return (
    <Card className="max-w-md w-full mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-100 mb-2">Welcome Back</h2>
        <p className="text-slate-400">Sign in to your account</p>
      </div>

      <form onSubmit={handleSubmitForm} className="space-y-4">
        {message.text ? (
          <Alert type={message.type}>{message.text}</Alert>
        ) : error ? (
          <Alert type="error">{error}</Alert>
        ) : null}

        <Input
          id="identifier"
          label="Username or Email"
          type="text"
          name="identifier"
          value={formData.identifier}
          onChange={handleInputChange}
          placeholder="Enter your username or email"
          error={errors.identifier}
          required
        />

        <Input
          id="password"
          label="Password"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleInputChange}
          placeholder="Enter your password"
          error={errors.password}
          required
        />

        <Button type="submit" variant="primary" loading={loading} className="w-full">
          Sign In
        </Button>
      </form>

      <div className="mt-8 pt-6 border-t border-slate-700/50 text-center">
        <p className="text-sm text-slate-400 mb-3">Don't have an account?</p>
        <button
          type="button"
          onClick={onRegister}
          className="text-sm font-medium text-indigo-400 hover:text-indigo-300 underline"
        >
          Create an account
        </button>
      </div>
    </Card>
  );
}
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { useAuth } from '../hook/useAuth';
import { setError } from '../auth.slice';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Card from '../../../components/ui/Card';
import Alert from '../../../components/ui/Alert';

export default function RegisterForm({ onLogin }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { handleRegister } = useAuth();
  const { loading, error } = useSelector((state) => state.auth);

  // Two-way binding state variable
  const [formData, setFormData] = useState({
    username: '',
    email: '',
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

  // Handles input changes and keeps state in sync (two-way binding)
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field-specific error as the user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // Form submission handler that calls the backend register API via the useAuth hook
  const handleSubmitForm = async (e) => {
    e.preventDefault();
    setErrors({});
    setMessage({ text: '', type: 'error' });
    dispatch(setError(null));

    // Client-side validation
    if (!formData.username.trim()) {
      setErrors((prev) => ({ ...prev, username: 'Username is required' }));
    }
    if (!formData.email.trim()) {
      setErrors((prev) => ({ ...prev, email: 'Email is required' }));
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setErrors((prev) => ({ ...prev, email: 'Please enter a valid email' }));
    }
    if (!formData.password || formData.password.length < 6) {
      setErrors((prev) => ({ ...prev, password: 'Password must be at least 6 characters' }));
    }

    if (Object.keys(errors).length > 0) return;

    await handleRegister({
      username: formData.username.trim(),
      email: formData.email.trim(),
      password: formData.password,
    });
    setMessage({
      text: 'Account created! Please verify your email, then log in.',
      type: 'success',
    });
    setTimeout(() => navigate('/login'), 1800);
  };

  return (
    <Card className="max-w-md w-full mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-100 mb-2">Create Account</h2>
        <p className="text-slate-400">Join us today</p>
      </div>

      <form onSubmit={handleSubmitForm} className="space-y-4">
        {message.text ? (
          <Alert type={message.type}>{message.text}</Alert>
        ) : error ? (
          <Alert type="error">{error}</Alert>
        ) : null}

        <Input
          id="username"
          label="Username"
          type="text"
          name="username"
          value={formData.username}
          onChange={handleInputChange}
          placeholder="Choose a username"
          error={errors.username}
          required
        />

        <Input
          id="email"
          label="Email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          placeholder="you@example.com"
          error={errors.email}
          required
        />

        <Input
          id="password"
          label="Password"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleInputChange}
          placeholder="Create a strong password"
          error={errors.password}
          required
        />

        <Button type="submit" variant="primary" loading={loading} className="w-full">
          Create Account
        </Button>
      </form>

      <div className="mt-8 pt-6 border-t border-slate-700/50 text-center">
        <p className="text-sm text-slate-400 mb-3">Already have an account?</p>
        <button
          type="button"
          onClick={onLogin}
          className="text-sm font-medium text-indigo-400 hover:text-indigo-300 underline"
        >
          Sign in
        </button>
      </div>
    </Card>
  );
}

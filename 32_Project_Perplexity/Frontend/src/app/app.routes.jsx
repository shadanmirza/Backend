import { createBrowserRouter, Navigate } from 'react-router';
import LoginPage from '../features/auth/pages/Login';
import RegisterPage from '../features/auth/pages/Register';
import Protected from '../features/auth/ui/Protected';
import Dashboard from '../features/chat/pages/Dashboard';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Protected><Dashboard /></Protected>,
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/register',
    element: <RegisterPage />,
  },
]);

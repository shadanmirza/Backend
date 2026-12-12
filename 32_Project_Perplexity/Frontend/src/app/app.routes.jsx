import { createBrowserRouter, Navigate } from 'react-router';
import LoginPage from '../features/auth/pages/Login';
import RegisterPage from '../features/auth/pages/Register';
import Protected from '../features/auth/ui/Protected';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Protected><h1>welcome</h1></Protected>,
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

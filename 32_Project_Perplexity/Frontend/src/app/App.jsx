import { RouterProvider } from 'react-router';
import { router } from './app.routes';
import { useAuth } from '../features/auth/hook/useAuth';
import { useEffect } from 'react';

export default function App() {

  const auth = useAuth()

  useEffect(()=>{
    auth.handleGetMe()
  }, [])

  return <RouterProvider router={router} />;
}

import { Outlet, useLocation } from 'react-router-dom';
import { Navigation } from './Navigation';
import { Toaster } from '@/components/ui/toaster';

export function Layout() {
  const location = useLocation();
  
  // Hide navigation on auth pages
  const hideNavigation = ['/login', '/register'].includes(location.pathname);

  return (
    <div className="min-h-screen bg-background">
      {!hideNavigation && <Navigation />}
      <main className="flex-1">
        <Outlet />
      </main>
      <Toaster />
    </div>
  );
}
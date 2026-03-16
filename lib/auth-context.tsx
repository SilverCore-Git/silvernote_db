'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';

interface AuthContextType {
  isAuthenticated: boolean;
  loading: boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Check if token exists in localStorage
    const token = localStorage.getItem('auth_token');
    
    if (!token && pathname && pathname.startsWith('/admin')) {
      // No token found, redirect to login
      setIsAuthenticated(false);
      setLoading(false);
      router.push('/login');
    } else if (token) {
      // Token found, user is authenticated
      setIsAuthenticated(true);
      setLoading(false);
    } else {
      // Not in admin area and no token - just mark as not authenticated
      setIsAuthenticated(false);
      setLoading(false);
    }
  }, [pathname, router]);

  const logout = () => {
    localStorage.removeItem('auth_token');
    setIsAuthenticated(false);
    
    // Also call logout API to clear server-side cookies
    fetch('/api/auth/check', { method: 'POST' }).catch(console.error);
    
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

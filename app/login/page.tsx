'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function LoginPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = await response.json();

      if (data.success) {
        // Store token in localStorage
        if (data.token) {
          localStorage.setItem('auth_token', data.token);
        }
        // Redirect to dashboard
        router.push('/');
      } else {
        setError(data.error || 'Login failed');
      }
    } catch (err) {
      setError('Connection error. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <div
        className="w-full max-w-md rounded-lg p-8 border"
        style={{
          backgroundColor: 'var(--bg2)',
          borderColor: 'rgba(242, 140, 40, 0.3)',
        }}
      >
        {/* Logo/Title */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2" style={{ color: 'var(--primary)' }}>
            ❤️
          </h1>
          <h2 className="text-2xl font-bold" style={{ color: 'var(--text)' }}>
            SilverNote
          </h2>
          <p className="mt-1 text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Admin Panel
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div
            className="flex items-start gap-3 p-4 rounded-lg mb-6 border"
            style={{
              backgroundColor: 'rgba(220, 38, 38, 0.1)',
              borderColor: 'rgba(220, 38, 38, 0.3)',
            }}
          >
            <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: '#fca5a5' }} />
            <p className="text-sm" style={{ color: '#fca5a5' }}>
              {error}
            </p>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium mb-2"
              style={{ color: 'var(--text)' }}
            >
              Admin Password
            </label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              disabled={loading}
              autoFocus
            />
          </div>

          <Button
            type="submit"
            disabled={loading || !password}
            className="w-full py-2 rounded-lg font-medium transition-colors"
            style={{
              backgroundColor: loading || !password ? 'rgba(242, 140, 40, 0.3)' : 'var(--primary)',
              color: 'var(--bg)',
            }}
            onMouseEnter={(e) => {
              if (!loading && password) {
                e.currentTarget.style.backgroundColor = 'var(--primary-hover)';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = loading || !password ? 'rgba(242, 140, 40, 0.3)' : 'var(--primary)';
            }}
          >
            {loading && <Loader className="h-4 w-4 mr-2 animate-spin inline" />}
            {loading ? 'Logging in...' : 'Login'}
          </Button>
        </form>

        {/* Info Text */}
        <p className="mt-6 text-center text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
          This is a protected admin panel.
          <br />
          Please enter the admin password.
        </p>
      </div>
    </div>
  );
}

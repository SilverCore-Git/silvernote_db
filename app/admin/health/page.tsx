'use client';

import { useEffect, useState } from 'react';
import { Loader, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HealthStatus {
  status: 'healthy' | 'warning' | 'error';
  database: { status: boolean; message: string; ping: number };
  api: { status: boolean; message: string; responseTime: number };
  notes_endpoint: { status: boolean; total: number };
  tags_endpoint: { status: boolean; total: number };
}

export default function HealthPage() {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  const checkHealth = async () => {
    setLoading(true);
    try {
      const startTime = Date.now();
      const response = await fetch('/api/health');
      const responseTime = Date.now() - startTime;
      const data = await response.json();

      setHealth({
        ...data.data,
        api: { ...data.data.api, responseTime },
      });
      setLastUpdate(new Date());
    } catch (error) {
      console.error('Health check failed:', error);
      setHealth({
        status: 'error',
        database: { status: false, message: 'Failed to connect', ping: 0 },
        api: { status: false, message: 'API unavailable', responseTime: 0 },
        notes_endpoint: { status: false, total: 0 },
        tags_endpoint: { status: false, total: 0 },
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkHealth();
    const interval = setInterval(checkHealth, 30000); // Refresh every 30s
    return () => clearInterval(interval);
  }, []);

  if (loading && !health) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader className="h-6 w-6 animate-spin" style={{ color: 'var(--primary)' }} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold" style={{ color: 'var(--text)' }}>System Health</h1>
          <p className="mt-2" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Monitor API and database status
          </p>
        </div>
        <Button onClick={checkHealth} variant="outline" className="gap-2">
          <RefreshCw className="h-4 w-4" />
          Check Now
        </Button>
      </div>

      {/* Overall Status */}
      {health && (
        <div className="border rounded-lg p-6" style={{
          backgroundColor: health.status === 'healthy' ? 'rgba(34, 197, 94, 0.05)' : health.status === 'warning' ? 'rgba(251, 146, 60, 0.05)' : 'rgba(220, 38, 38, 0.05)',
          borderColor: health.status === 'healthy' ? 'rgba(34, 197, 94, 0.3)' : health.status === 'warning' ? 'rgba(251, 146, 60, 0.3)' : 'rgba(220, 38, 38, 0.3)',
        }}>
          <div className="flex items-center gap-3">
            {health.status === 'healthy' ? (
              <CheckCircle className="h-6 w-6" style={{ color: '#86efac' }} />
            ) : health.status === 'warning' ? (
              <AlertCircle className="h-6 w-6" style={{ color: '#fed7aa' }} />
            ) : (
              <AlertCircle className="h-6 w-6" style={{ color: '#fca5a5' }} />
            )}
            <div>
              <h3 className="font-semibold capitalize" style={{ color: 'var(--text)' }}>
                System Status: {health.status}
              </h3>
              {lastUpdate && (
                <p className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  Last updated: {lastUpdate.toLocaleTimeString()}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Health Checks Grid */}
      {health && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Database */}
          <div className="border rounded-lg p-6 space-y-3" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.3)' }}>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold" style={{ color: 'var(--text)' }}>Database</h3>
              {health.database.status ? (
                <CheckCircle className="h-5 w-5" style={{ color: '#86efac' }} />
              ) : (
                <AlertCircle className="h-5 w-5" style={{ color: '#fca5a5' }} />
              )}
            </div>
            <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>{health.database.message}</p>
            <div className="rounded p-2 text-xs font-mono" style={{ backgroundColor: 'var(--bg)', color: 'var(--primary)' }}>
              Ping: {health.database.ping}ms
            </div>
          </div>

          {/* API */}
          <div className="border rounded-lg p-6 space-y-3" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.3)' }}>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold" style={{ color: 'var(--text)' }}>API</h3>
              {health.api.status ? (
                <CheckCircle className="h-5 w-5" style={{ color: '#86efac' }} />
              ) : (
                <AlertCircle className="h-5 w-5" style={{ color: '#fca5a5' }} />
              )}
            </div>
            <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>{health.api.message}</p>
            <div className="rounded p-2 text-xs font-mono" style={{ backgroundColor: 'var(--bg)', color: 'var(--primary)' }}>
              Response Time: {health.api.responseTime}ms
            </div>
          </div>

          {/* Notes Endpoint */}
          <div className="border rounded-lg p-6 space-y-3" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.3)' }}>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold" style={{ color: 'var(--text)' }}>Notes Endpoint</h3>
              {health.notes_endpoint.status ? (
                <CheckCircle className="h-5 w-5" style={{ color: '#86efac' }} />
              ) : (
                <AlertCircle className="h-5 w-5" style={{ color: '#fca5a5' }} />
              )}
            </div>
            <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
              {health.notes_endpoint.status
                ? `Total notes: ${health.notes_endpoint.total}`
                : 'Endpoint unavailable'}
            </p>
          </div>

          {/* Tags Endpoint */}
          <div className="border rounded-lg p-6 space-y-3" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.3)' }}>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold" style={{ color: 'var(--text)' }}>Tags Endpoint</h3>
              {health.tags_endpoint.status ? (
                <CheckCircle className="h-5 w-5" style={{ color: '#86efac' }} />
              ) : (
                <AlertCircle className="h-5 w-5" style={{ color: '#fca5a5' }} />
              )}
            </div>
            <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
              {health.tags_endpoint.status
                ? `Total tags: ${health.tags_endpoint.total}`
                : 'Endpoint unavailable'}
            </p>
          </div>
        </div>
      )}

      {/* Refresh Info */}
      <div className="border rounded-lg p-4" style={{ backgroundColor: 'rgba(242, 140, 40, 0.05)', borderColor: 'rgba(242, 140, 40, 0.3)' }}>
        <p className="text-sm" style={{ color: 'rgba(242, 140, 40, 0.8)' }}>
          ℹ️ This page automatically refreshes every 30 seconds. Changes in status will be reflected
          here.
        </p>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { Loader, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Stats {
  totalNotes: number;
  totalUsers: number;
  totalTags: number;
  notesLast24h: number;
  averageNoteLength: number;
  topUsers: Array<{ user_id: string; count: number }>;
}

export default function StatsPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/stats');
      const data = await response.json();

      if (data.success) {
        setStats(data.data);
      } else {
        setError(data.error || 'Failed to load statistics');
      }
    } catch (err) {
      setError('Failed to fetch statistics');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader className="h-6 w-6 animate-spin" style={{ color: 'var(--primary)' }} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg p-6 border" style={{ backgroundColor: 'rgba(220, 38, 38, 0.1)', borderColor: 'rgba(220, 38, 38, 0.3)' }}>
        <p style={{ color: '#fca5a5' }}>{error}</p>
        <Button onClick={loadStats} variant="outline" className="mt-4">
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold" style={{ color: 'var(--text)' }}>Statistics</h1>
          <p className="mt-2" style={{ color: 'rgba(255,255,255,0.6)' }}>
            System metrics and analytics
          </p>
        </div>
        <Button onClick={loadStats} variant="outline" className="gap-2">
          <RefreshCw className="h-4 w-4" />
          Refresh
        </Button>
      </div>

      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Total Notes */}
          <div className="border rounded-lg p-6" style={{ backgroundColor: 'rgba(242, 140, 40, 0.05)', borderColor: 'var(--primary)' }}>
            <h3 className="text-sm font-medium" style={{ color: 'rgba(255,255,255,0.6)' }}>Total Notes</h3>
            <p className="text-4xl font-bold mt-2" style={{ color: 'var(--primary)' }}>{stats.totalNotes}</p>
            <p className="text-xs mt-2" style={{ color: 'rgba(255,255,255,0.5)' }}>All notes in system</p>
          </div>

          {/* Total Users */}
          <div className="border rounded-lg p-6" style={{ backgroundColor: 'rgba(242, 140, 40, 0.05)', borderColor: 'var(--primary)' }}>
            <h3 className="text-sm font-medium" style={{ color: 'rgba(255,255,255,0.6)' }}>Unique Users</h3>
            <p className="text-4xl font-bold mt-2" style={{ color: 'var(--primary)' }}>{stats.totalUsers}</p>
            <p className="text-xs mt-2" style={{ color: 'rgba(255,255,255,0.5)' }}>Active users in system</p>
          </div>

          {/* Total Tags */}
          <div className="border rounded-lg p-6" style={{ backgroundColor: 'rgba(242, 140, 40, 0.05)', borderColor: 'var(--primary)' }}>
            <h3 className="text-sm font-medium" style={{ color: 'rgba(255,255,255,0.6)' }}>Total Tags</h3>
            <p className="text-4xl font-bold mt-2" style={{ color: 'var(--primary)' }}>{stats.totalTags}</p>
            <p className="text-xs mt-2" style={{ color: 'rgba(255,255,255,0.5)' }}>Unique tags created</p>
          </div>

          {/* Last 24h */}
          <div className="border rounded-lg p-6" style={{ backgroundColor: 'rgba(242, 140, 40, 0.05)', borderColor: 'var(--primary)' }}>
            <h3 className="text-sm font-medium" style={{ color: 'rgba(255,255,255,0.6)' }}>Last 24 Hours</h3>
            <p className="text-4xl font-bold mt-2" style={{ color: 'var(--primary)' }}>{stats.notesLast24h}</p>
            <p className="text-xs mt-2" style={{ color: 'rgba(255,255,255,0.5)' }}>New notes created</p>
          </div>

          {/* Average Note Length */}
          <div className="border rounded-lg p-6" style={{ backgroundColor: 'rgba(242, 140, 40, 0.05)', borderColor: 'var(--primary)' }}>
            <h3 className="text-sm font-medium" style={{ color: 'rgba(255,255,255,0.6)' }}>Avg Note Length</h3>
            <p className="text-4xl font-bold mt-2" style={{ color: 'var(--primary)' }}>
              {Math.round(stats.averageNoteLength)}
            </p>
            <p className="text-xs mt-2" style={{ color: 'rgba(255,255,255,0.5)' }}>Characters per note</p>
          </div>

          {/* Engagement */}
          <div className="border rounded-lg p-6" style={{ backgroundColor: 'rgba(242, 140, 40, 0.05)', borderColor: 'var(--primary)' }}>
            <h3 className="text-sm font-medium" style={{ color: 'rgba(255,255,255,0.6)' }}>Engagement</h3>
            <p className="text-4xl font-bold mt-2" style={{ color: 'var(--primary)' }}>
              {stats.totalNotes > 0 ? ((stats.totalNotes / stats.totalUsers) || 0).toFixed(1) : '0'}
            </p>
            <p className="text-xs mt-2" style={{ color: 'rgba(255,255,255,0.5)' }}>Notes per user</p>
          </div>
        </div>
      )}

      {/* Top Users */}
      {stats && stats.topUsers && stats.topUsers.length > 0 && (
        <div className="border rounded-lg p-6" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.3)' }}>
          <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--text)' }}>Top Users</h2>
          <div className="space-y-2">
            {stats.topUsers.slice(0, 10).map((user, index) => (
              <div key={index} className="flex items-center justify-between py-2" style={{borderBottomColor: 'rgba(242, 140, 40, 0.1)', borderBottomWidth: index !== stats.topUsers.length - 1 ? '1px' : '0' }}>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium" style={{ color: 'var(--primary)' }}>#{index + 1}</span>
                  <span className="text-sm font-medium" style={{ color: 'var(--text)' }}>{user.user_id}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-32 h-2 rounded-full" style={{ backgroundColor: 'rgba(242, 140, 40, 0.2)' }}>
                    <div
                      className="h-2 rounded-full"
                      style={{
                        width: `${(user.count / (stats.topUsers[0]?.count || 1)) * 100}%`,
                        backgroundColor: 'var(--primary)',
                      }}
                    />
                  </div>
                  <span className="text-sm font-medium w-8 text-right" style={{ color: 'var(--text)' }}>
                    {user.count}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

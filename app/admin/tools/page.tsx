'use client';

import { useState, useEffect } from 'react';
import { Search, AlertCircle, CheckCircle, Loader } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';


export default function ToolsPage() {
  const [activeTab, setActiveTab] = useState<'bulk-delete' | 'search' | 'stats'>('bulk-delete');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'error' | 'success'; text: string } | null>(null);
  
  // Bulk delete state
  const [deleteUser, setDeleteUser] = useState('');
  const [deleteTitle, setDeleteTitle] = useState('');
  const [deleteUuid, setDeleteUuid] = useState('');
  const [previewResults, setPreviewResults] = useState<any[]>([]);
  const [matchedCount, setMatchedCount] = useState(0);
  const [showPreview, setShowPreview] = useState(false);

  // Search state
  const [searchUuid, setSearchUuid] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [searching, setSearching] = useState(false);

  // Stats state
  const [stats, setStats] = useState<any>(null);
  const [statsLoading, setStatsLoading] = useState(false);

  const previewDelete = async () => {
    setLoading(true);
    setMessage(null);
    try {
      const params = new URLSearchParams({
        dry_run: 'true',
        ...(deleteUser && { user_id: deleteUser }),
        ...(deleteTitle && { title: deleteTitle }),
        ...(deleteUuid && { uuid: deleteUuid }),
      });

      const response = await fetch(`/api/notes/delete-batch?${params}`);
      const data = await response.json();

      if (data.success) {
        setPreviewResults(data.preview || []);
        setMatchedCount(data.matchedCount);
        setShowPreview(true);
        setMessage({ type: 'success', text: `Found ${data.matchedCount} matching notes` });
      } else {
        setMessage({ type: 'error', text: data.error });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to preview' });
    } finally {
      setLoading(false);
    }
  };

  const executeBulkDelete = async () => {
    if (!confirm(`Delete ${matchedCount} notes? This cannot be undone!`)) return;

    setLoading(true);
    setMessage(null);
    try {
      const response = await fetch('/api/notes/delete-batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conditions: {
            ...(deleteUser && { user_id: deleteUser }),
            ...(deleteTitle && { title: deleteTitle }),
            ...(deleteUuid && { uuid: deleteUuid }),
          },
        }),
      });

      const data = await response.json();

      if (data.success) {
        setMessage({ type: 'success', text: `Successfully deleted ${data.deletedCount} notes` });
        setShowPreview(false);
        setDeleteUser('');
        setDeleteTitle('');
        setDeleteUuid('');
      } else {
        setMessage({ type: 'error', text: data.error });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to delete notes' });
    } finally {
      setLoading(false);
    }
  };

  const searchByUuid = async () => {
    if (!searchUuid) return;
    setSearching(true);
    setMessage(null);

    try {
      const response = await fetch(`/api/notes/${searchUuid}`);
      const data = await response.json();

      if (data.success) {
        setSearchResults([data.data]);
        setMessage({ type: 'success', text: 'Note found' });
      } else {
        setSearchResults([]);
        setMessage({ type: 'error', text: 'Note not found' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Search failed' });
    } finally {
      setSearching(false);
    }
  };

  const loadStats = async () => {
    setStatsLoading(true);
    try {
      // Fetch stats from API
      const notesResponse = await fetch('/api/notes?limit=1');
      const notesData = await notesResponse.json();

      setStats({
        totalNotes: notesData.data?.pagination?.total || 0,
        lastUpdated: new Date().toLocaleString(),
      });
    } catch (error) {
      console.error('Failed to load stats:', error);
    } finally {
      setStatsLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'stats' && !stats) {
      loadStats();
    }
  }, [activeTab, stats]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold" style={{ color: 'var(--text)' }}>Moderation Tools</h1>
        <p className="mt-2" style={{ color: 'rgba(255,255,255,0.6)' }}>
          Advanced bulk operations and system management
        </p>
      </div>

      {message && (
        <div
          className="flex items-start gap-3 p-4 rounded-lg border"
          style={{
            backgroundColor: message.type === 'error' ? 'rgba(220, 38, 38, 0.1)' : 'rgba(34, 197, 94, 0.1)',
            borderColor: message.type === 'error' ? 'rgba(220, 38, 38, 0.3)' : 'rgba(34, 197, 94, 0.3)',
          }}
        >
          {message.type === 'error' ? (
            <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: '#fca5a5' }} />
          ) : (
            <CheckCircle className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: '#86efac' }} />
          )}
          <p
            className="text-sm"
            style={{ color: message.type === 'error' ? '#fca5a5' : '#86efac' }}
          >
            {message.text}
          </p>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-4 border-b" style={{ borderBottomColor: 'rgba(242, 140, 40, 0.2)' }}>
        <button
          onClick={() => setActiveTab('bulk-delete')}
          className="px-4 py-2 font-medium border-b-2 transition-colors"
          style={{
            borderBottomColor: activeTab === 'bulk-delete' ? 'var(--primary)' : 'transparent',
            color: activeTab === 'bulk-delete' ? 'var(--primary)' : 'rgba(255,255,255,0.6)',
          }}
          onMouseEnter={(e) => {
            if (activeTab !== 'bulk-delete') e.currentTarget.style.color = 'var(--text)';
          }}
          onMouseLeave={(e) => {
            if (activeTab !== 'bulk-delete') e.currentTarget.style.color = 'rgba(255,255,255,0.6)';
          }}
        >
          Bulk Delete
        </button>
        <button
          onClick={() => setActiveTab('search')}
          className="px-4 py-2 font-medium border-b-2 transition-colors"
          style={{
            borderBottomColor: activeTab === 'search' ? 'var(--primary)' : 'transparent',
            color: activeTab === 'search' ? 'var(--primary)' : 'rgba(255,255,255,0.6)',
          }}
          onMouseEnter={(e) => {
            if (activeTab !== 'search') e.currentTarget.style.color = 'var(--text)';
          }}
          onMouseLeave={(e) => {
            if (activeTab !== 'search') e.currentTarget.style.color = 'rgba(255,255,255,0.6)';
          }}
        >
          UUID Search
        </button>
        <button
          onClick={() => setActiveTab('stats')}
          className="px-4 py-2 font-medium border-b-2 transition-colors"
          style={{
            borderBottomColor: activeTab === 'stats' ? 'var(--primary)' : 'transparent',
            color: activeTab === 'stats' ? 'var(--primary)' : 'rgba(255,255,255,0.6)',
          }}
          onMouseEnter={(e) => {
            if (activeTab !== 'stats') e.currentTarget.style.color = 'var(--text)';
          }}
          onMouseLeave={(e) => {
            if (activeTab !== 'stats') e.currentTarget.style.color = 'rgba(255,255,255,0.6)';
          }}
        >
          Statistics
        </button>
      </div>

      {/* Bulk Delete Tab */}
      {activeTab === 'bulk-delete' && (
        <div className="border rounded-lg p-6 space-y-4" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.3)' }}>
          <h2 className="text-xl font-semibold" style={{ color: 'var(--text)' }}>Bulk Delete Notes</h2>
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Delete multiple notes based on conditions. Always preview before deleting!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="delete-user">User ID</Label>
              <Input
                id="delete-user"
                placeholder="e.g., user123"
                value={deleteUser}
                onChange={(e) => setDeleteUser(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="delete-title">Title (regex)</Label>
              <Input
                id="delete-title"
                placeholder="e.g., test.*"
                value={deleteTitle}
                onChange={(e) => setDeleteTitle(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="delete-uuid">UUID</Label>
              <Input
                id="delete-uuid"
                placeholder="Exact UUID"
                value={deleteUuid}
                onChange={(e) => setDeleteUuid(e.target.value)}
                className="mt-1"
              />
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              onClick={previewDelete}
              disabled={!deleteUser && !deleteTitle && !deleteUuid}
              variant="outline"
            >
              {loading && <Loader className="h-4 w-4 mr-2 animate-spin" />}
              Preview Results
            </Button>
          </div>

          {showPreview && (
            <div className="space-y-4 border-t pt-4" style={{ borderTopColor: 'rgba(242, 140, 40, 0.2)' }}>
              <div className="border rounded p-3" style={{ backgroundColor: 'rgba(251, 146, 60, 0.1)', borderColor: 'rgba(251, 146, 60, 0.3)' }}>
                <p className="text-sm" style={{ color: '#fed7aa' }}>
                  ⚠️ Ready to delete <strong>{matchedCount}</strong> notes
                </p>
              </div>

              {previewResults.length > 0 && (
                <div className="space-y-2">
                  <h3 className="font-semibold" style={{ color: 'var(--text)' }}>Preview (first 10):</h3>
                  <div className="max-h-64 overflow-y-auto space-y-2">
                    {previewResults.map((note, index) => (
                      <div key={index} className="p-3 rounded text-sm" style={{ backgroundColor: 'rgba(242, 140, 40, 0.05)', borderLeft: '3px solid var(--primary)' }}>
                        <p className="font-mono text-xs" style={{ color: 'var(--primary)' }}>{note.uuid}</p>
                        <p className="font-medium" style={{ color: 'var(--text)' }}>{note.title}</p>
                        <p className="text-xs" style={{ color: 'rgba(255,255,255,0.6)' }}>User: {note.user_id}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <Button
                onClick={executeBulkDelete}
                variant="destructive"
                disabled={loading}
              >
                {loading && <Loader className="h-4 w-4 mr-2 animate-spin" />}
                Confirm Delete
              </Button>
            </div>
          )}
        </div>
      )}

      {/* UUID Search Tab */}
      {activeTab === 'search' && (
        <div className="border rounded-lg p-6 space-y-4" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.3)' }}>
          <h2 className="text-xl font-semibold" style={{ color: 'var(--text)' }}>Search by UUID</h2>
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Find a specific note using its UUID
          </p>

          <div className="flex gap-2">
            <Input
              placeholder="Enter UUID..."
              value={searchUuid}
              onChange={(e) => setSearchUuid(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && searchByUuid()}
              className="flex-1"
            />
            <Button onClick={searchByUuid} disabled={!searchUuid || searching}>
              {searching && <Loader className="h-4 w-4 mr-2 animate-spin" />}
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
          </div>

          {searchResults.length > 0 && (
            <div className="space-y-2 border-t pt-4" style={{ borderTopColor: 'rgba(242, 140, 40, 0.2)' }}>
              {searchResults.map((note, index) => (
                <div key={index} className="rounded-lg p-4 border" style={{ backgroundColor: 'rgba(242, 140, 40, 0.05)', borderColor: 'rgba(242, 140, 40, 0.3)' }}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs font-semibold" style={{ color: 'var(--primary)' }}>UUID</p>
                      <p className="font-mono text-xs p-2 rounded mt-1 break-all" style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}>
                        {note.uuid}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold" style={{ color: 'var(--primary)' }}>User ID</p>
                      <p className="text-sm" style={{ color: 'var(--text)' }}>{note.user_id || '-'}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold" style={{ color: 'var(--primary)' }}>Title</p>
                      <p className="text-sm" style={{ color: 'var(--text)' }}>{note.title}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold" style={{ color: 'var(--primary)' }}>Date</p>
                      <p className="text-sm" style={{ color: 'var(--text)' }}>
                        {note.date ? new Date(note.date).toLocaleDateString() : '-'}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3">
                    <p className="text-xs font-semibold mb-1" style={{ color: 'var(--primary)' }}>Content Preview</p>
                    <p className="text-sm p-2 rounded max-h-32 overflow-hidden" style={{ backgroundColor: 'var(--bg)', color: 'rgba(255,255,255,0.7)' }}>
                      {note.content?.substring(0, 200)}...
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Statistics Tab */}
      {activeTab === 'stats' && (
        <div className="border rounded-lg p-6 space-y-4" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.3)' }}>
          <h2 className="text-xl font-semibold" style={{ color: 'var(--text)' }}>System Statistics</h2>

          {statsLoading && (
            <div className="flex items-center justify-center py-8">
              <Loader className="h-6 w-6 animate-spin text-gray-400" />
            </div>
          )}

          {stats && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-lg p-4 border" style={{ backgroundColor: 'rgba(242, 140, 40, 0.05)', borderColor: 'var(--primary)' }}>
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>Total Notes</p>
                <p className="text-3xl font-bold mt-2" style={{ color: 'var(--primary)' }}>{stats.totalNotes}</p>
              </div>
              <div className="rounded-lg p-4 border" style={{ backgroundColor: 'rgba(242, 140, 40, 0.05)', borderColor: 'var(--primary)' }}>
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>Last Updated</p>
                <p className="text-sm font-medium mt-2" style={{ color: 'var(--text)' }}>{stats.lastUpdated}</p>
              </div>
            </div>
          )}

          <div className="mt-4">
            <Button onClick={loadStats} variant="outline">
              {statsLoading && <Loader className="h-4 w-4 mr-2 animate-spin" />}
              Refresh Statistics
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

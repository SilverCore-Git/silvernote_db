'use client';

import { useEffect, useState, useCallback } from 'react';
import { Trash2, Edit, Loader, Copy, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Note } from '@/types/index';

interface NotesTableProps {
  userId?: string;
  onEdit: (note: Note) => void;
}

export default function NotesTable({ userId, onEdit }: NotesTableProps) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [searchType, setSearchType] = useState<'title' | 'uuid'>('title');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [deletingIds, setDeletingIds] = useState<Set<string>>(new Set());
  const limit = 10;

  const fetchNotes = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
        ...(search && { [searchType === 'uuid' ? 'uuid' : 'search']: search }),
        ...(userId && { user_id: userId }),
      });

      const response = await fetch(`/api/notes?${params}`);
      const data = await response.json();

      if (data.success) {
        setNotes(data.data.notes);
        setTotalPages(data.data.pagination.pages);
        setError(null);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Failed to fetch notes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [page, search, searchType, userId]);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this note?')) {
      setDeletingIds(prev => new Set(prev).add(id));
      try {
        const response = await fetch(`/api/notes/${id}`, { method: 'DELETE' });
        if (response.ok) {
          setNotes(notes.filter(n => n._id !== id));
        }
      } catch (err) {
        console.error('Delete error:', err);
      } finally {
        setDeletingIds(prev => {
          const newSet = new Set(prev);
          newSet.delete(id);
          return newSet;
        });
      }
    }
  };

  const copyUuid = (uuid: string) => {
    navigator.clipboard.writeText(uuid);
    setCopiedId(uuid);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 items-end">
        <div className="flex-1">
          <label className="text-sm font-medium" style={{ color: 'var(--text)' }}>Search Type</label>
          <select
            value={searchType}
            onChange={(e) => {
              setSearchType(e.target.value as 'title' | 'uuid');
              setPage(1);
            }}
            className="w-full max-w-xs mt-1 px-3 py-2 rounded-lg"
            style={{
              backgroundColor: 'var(--bg2)',
              borderColor: 'rgba(242, 140, 40, 0.3)',
              color: 'var(--text)',
              border: '1px solid rgba(242, 140, 40, 0.3)',
            }}
          >
            <option style={{ backgroundColor: 'var(--bg2)', color: 'var(--text)' }} value="title">Search by Title</option>
            <option style={{ backgroundColor: 'var(--bg2)', color: 'var(--text)' }} value="uuid">Search by UUID</option>
          </select>
        </div>
        <div className="flex-1">
          <label className="text-sm font-medium" style={{ color: 'var(--text)' }}>
            {searchType === 'uuid' ? 'UUID' : 'Title'}
          </label>
          <Input
            placeholder={searchType === 'uuid' ? 'Enter UUID...' : 'Search notes...'}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="mt-1"
          />
        </div>
      </div>

      {error && (
        <div className="p-3 rounded text-sm" style={{ backgroundColor: 'rgba(220, 38, 38, 0.1)', borderLeft: '3px solid #dc2626', color: '#fca5a5' }}>
          {error}
        </div>
      )}

      <div className="border rounded-lg overflow-hidden" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.3)' }}>
        <table className="w-full text-sm">
          <thead style={{ backgroundColor: 'rgba(242, 140, 40, 0.05)' }}>
            <tr style={{ borderBottomColor: 'rgba(242, 140, 40, 0.2)' }}>
              <th className="px-6 py-3 text-left font-semibold" style={{ color: 'var(--primary)' }}>UUID</th>
              <th className="px-6 py-3 text-left font-semibold" style={{ color: 'var(--primary)' }}>Title</th>
              <th className="px-6 py-3 text-left font-semibold" style={{ color: 'var(--primary)' }}>User ID</th>
              <th className="px-6 py-3 text-left font-semibold" style={{ color: 'var(--primary)' }}>Date</th>
              <th className="px-6 py-3 text-right font-semibold" style={{ color: 'var(--primary)' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {notes.map((note, index) => (
              <tr 
                key={note._id}
                style={{
                  backgroundColor: index % 2 === 0 ? 'transparent' : 'rgba(242, 140, 40, 0.02)',
                  borderBottomColor: 'rgba(242, 140, 40, 0.1)',
                }}
                className="border-b transition-colors"
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(242, 140, 40, 0.05)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = index % 2 === 0 ? 'transparent' : 'rgba(242, 140, 40, 0.02)';
                }}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <code className="text-xs px-2 py-1 rounded max-w-xs truncate" style={{ backgroundColor: 'var(--bg)', color: 'var(--primary)', fontFamily: 'monospace' }}>
                      {note.uuid || 'N/A'}
                    </code>
                    {note.uuid && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => copyUuid(note.uuid!)}
                        className="h-6 w-6 p-0"
                      >
                        {copiedId === note.uuid ? (
                          <CheckCircle className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                        ) : (
                          <Copy className="h-4 w-4" style={{ color: 'rgba(255,255,255,0.5)' }} />
                        )}
                      </Button>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-300 truncate max-w-xs" style={{ color: 'var(--text)' }}>
                  {note.title || 'Untitled'}
                </td>
                <td className="px-6 py-4" style={{ color: 'rgba(255,255,255,0.6)' }}>{note.user_id || '-'}</td>
                <td className="px-6 py-4" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  {note.date ? new Date(note.date).toLocaleDateString() : '-'}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onEdit(note)}
                      className="gap-1"
                    >
                      <Edit className="h-4 w-4" />
                      Edit
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(note._id || '')}
                      disabled={deletingIds.has(note._id || '')}
                      className="gap-1"
                    >
                      {deletingIds.has(note._id || '') ? (
                        <Loader className="h-4 w-4 animate-spin" />
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {notes.length === 0 && !loading && (
        <div className="text-center py-8" style={{ color: 'rgba(255,255,255,0.4)' }}>
          No notes found
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <Button
            disabled={page === 1}
            onClick={() => setPage(p => Math.max(1, p - 1))}
            variant="outline"
          >
            Previous
          </Button>
          <span className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Page {page} of {totalPages}
          </span>
          <Button
            disabled={page === totalPages}
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            variant="outline"
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}

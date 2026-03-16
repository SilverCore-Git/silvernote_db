'use client';

import { useState } from 'react';
import NotesTable from '@/components/notes-table';
import NoteEditor from '@/components/note-editor';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, RotateCcw } from 'lucide-react';
import { Note, Tag } from '@/types/index';
import { useEffect } from 'react';

export default function NotesPage() {
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [userId, setUserId] = useState('');
  const [tags, setTags] = useState<Tag[]>([]);

  useEffect(() => {
    // Fetch available tags
    fetch('/api/tags')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setTags(data.data);
        }
      });
  }, []);

  const handleEditNote = (note: Note) => {
    setEditingNote(note);
    setEditorOpen(true);
  };

  const handleCreateNote = () => {
    setEditingNote(null);
    setEditorOpen(true);
  };

  const handleSaveNote = async (note: Note) => {
    try {
      const method = note._id ? 'PATCH' : 'POST';
      const url = note._id ? `/api/notes/${note._id}` : '/api/notes';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(note),
      });

      if (response.ok) {
        setEditorOpen(false);
        setEditingNote(null);
      }
    } catch (error) {
      console.error('Save error:', error);
    }
  };

  const clearUserFilter = () => {
    setUserId('');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2" style={{ color: 'var(--text)' }}>Notes Management</h1>
          <p style={{ color: 'rgba(255,255,255,0.6)' }}>
            View, search, and manage all system notes
          </p>
        </div>
        <Button onClick={handleCreateNote} className="gap-2">
          <Plus className="h-4 w-4" />
          New Note
        </Button>
      </div>

      <div className="border rounded-xl p-6 space-y-4" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.3)' }}>
        <h2 className="font-semibold text-lg" style={{ color: 'var(--text)' }}>Filters</h2>
        <div className="flex gap-4 items-end">
          <div className="flex-1">
            <Label htmlFor="user-filter">Filter by User ID</Label>
            <Input
              id="user-filter"
              placeholder="Enter user ID to filter..."
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="mt-1"
            />
          </div>
          {userId && (
            <Button
              onClick={clearUserFilter}
              variant="outline"
              className="gap-2"
            >
              <RotateCcw className="h-4 w-4" />
              Clear
            </Button>
          )}
        </div>
        {userId && (
          <div className="text-sm rounded p-3" style={{ backgroundColor: 'rgba(242, 140, 40, 0.1)', borderLeft: '3px solid var(--primary)', color: 'rgba(255,255,255,0.8)' }}>
            ℹ️ Showing notes for user: <strong>{userId}</strong>
          </div>
        )}
      </div>

      <NotesTable userId={userId || undefined} onEdit={handleEditNote} />

      <NoteEditor
        note={editingNote}
        open={editorOpen}
        onOpenChange={setEditorOpen}
        onSave={handleSaveNote}
        availableTags={tags}
      />
    </div>
  );
}

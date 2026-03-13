'use client';

import { useState } from 'react';
import NotesTable from '@/components/notes-table';
import NoteEditor from '@/components/note-editor';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus } from 'lucide-react';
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
        // Optionally: refresh the table
      }
    } catch (error) {
      console.error('Save error:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Notes Management</h1>
        <p className="mt-2 text-gray-600">
          View, search, and edit your notes.
        </p>
      </div>

      <div className="flex gap-4 items-end">
        <div className="flex-1">
          <Label htmlFor="user-filter">Filter by User ID</Label>
          <Input
            id="user-filter"
            placeholder="Enter user ID..."
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          />
        </div>
        <Button onClick={handleCreateNote} className="gap-2">
          <Plus className="h-4 w-4" />
          New Note
        </Button>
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

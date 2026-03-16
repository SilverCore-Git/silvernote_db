'use client';

import { useEffect, useState } from 'react';
import { Loader, Copy, CheckCircle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Note, Tag } from '@/types/index';

interface NoteEditorProps {
  note: Note | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (note: Note) => Promise<void>;
  availableTags: Tag[];
}

export default function NoteEditor({
  note,
  open,
  onOpenChange,
  onSave,
  availableTags,
}: NoteEditorProps) {
  const [formData, setFormData] = useState<Partial<Note>>({});
  const [loading, setLoading] = useState(false);
  const [selectedTags, setSelectedTags] = useState<number[]>([]);
  const [copied, setCopied] = useState(false);
  const isCreating = !note;

  useEffect(() => {
    if (note) {
      setFormData(note);
      setSelectedTags(note.tags || []);
    } else {
      setFormData({
        title: '',
        content: '',
        user_id: '',
        tags: [],
      });
      setSelectedTags([]);
    }
  }, [note, open]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleTagToggle = (tagId: number) => {
    setSelectedTags((prev) =>
      prev.includes(tagId)
        ? prev.filter((id) => id !== tagId)
        : [...prev, tagId]
    );
  };

  const copyUuid = () => {
    if (formData.uuid) {
      navigator.clipboard.writeText(formData.uuid);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSave({
        ...(note || {}),
        ...formData,
        tags: selectedTags,
      } as Note);
      onOpenChange(false);
    } catch (error) {
      console.error('Save error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{note ? 'Edit Note' : 'Create Note'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* UUID Display for existing notes */}
          {note && formData.uuid && (
            <div>
              <Label>UUID</Label>
              <div className="flex items-center gap-2 mt-2">
                <Input
                  value={formData.uuid}
                  disabled
                  className="font-mono text-xs"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={copyUuid}
                  className="gap-1"
                >
                  {copied ? (
                    <>
                      <CheckCircle className="h-4 w-4" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}

          {/* User ID Field */}
          <div>
            <Label htmlFor="user_id">User ID {!isCreating && '(Read-only)'}</Label>
            <Input
              id="user_id"
              name="user_id"
              value={formData.user_id || ''}
              onChange={handleChange}
              placeholder="User identifier"
              disabled={!isCreating}
            />
          </div>

          {/* Title Field */}
          <div>
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              name="title"
              value={formData.title || ''}
              onChange={handleChange}
              placeholder="Note title"
              required
            />
          </div>

          {/* Content Field */}
          <div>
            <Label htmlFor="content">Content</Label>
            <Textarea
              id="content"
              name="content"
              value={formData.content || ''}
              onChange={handleChange}
              placeholder="Note content"
              rows={8}
              required
            />
          </div>

          {/* Tags - Only show when editing */}
          {!isCreating && (
            <div>
              <Label>Tags</Label>
              <div className="grid grid-cols-2 gap-3 mt-2">
                {availableTags.map((tag) => (
                  <label 
                    key={tag._id} 
                    className="flex items-center gap-2 cursor-pointer p-2 rounded transition-colors"
                    style={{ color: 'var(--text)' }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(242, 140, 40, 0.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={selectedTags.includes(tag.id)}
                      onChange={() => handleTagToggle(tag.id)}
                      className="rounded"
                      style={{
                        accentColor: 'var(--primary)',
                      }}
                    />
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: tag.color }}
                    />
                    <span className="text-sm">{tag.name}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading && <Loader className="h-4 w-4 mr-2 animate-spin" />}
              Save
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

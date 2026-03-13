'use client';

import { useState } from 'react';
import TagsManager from '@/components/tags-manager';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function TagsPage() {
  const [userId, setUserId] = useState('');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Tags Management</h1>
        <p className="mt-2 text-gray-600">
          Create, edit, and manage your tags.
        </p>
      </div>

      <div className="max-w-xs">
        <Label htmlFor="user-filter">Filter by User ID (Optional)</Label>
        <Input
          id="user-filter"
          placeholder="Enter user ID..."
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />
      </div>

      <TagsManager userId={userId || undefined} />
    </div>
  );
}

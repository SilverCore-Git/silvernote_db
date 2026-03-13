'use client';

import { BookOpen, Settings } from 'lucide-react';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-gray-900" />
          <h1 className="text-xl font-bold text-gray-900">SilverNote Admin</h1>
        </div>
        <nav className="flex items-center gap-6">
          <Link
            href="/admin/notes"
            className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
          >
            Notes
          </Link>
          <Link
            href="/admin/tags"
            className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
          >
            Tags
          </Link>
          <button className="p-2 hover:bg-gray-100 rounded-md transition-colors">
            <Settings className="h-5 w-5 text-gray-600" />
          </button>
        </nav>
      </div>
    </header>
  );
}

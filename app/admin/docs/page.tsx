'use client';

export default function DocsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 py-6">
      <div>
        <h1 className="text-4xl font-bold" style={{ color: 'var(--text)' }}>SilverNote Admin Documentation</h1>
        <p className="mt-2" style={{ color: 'rgba(255,255,255,0.6)' }}>
          Complete guide for administrators and moderators
        </p>
      </div>

      {/* Table of Contents */}
      <div className="border rounded-lg p-6" style={{ backgroundColor: 'rgba(242, 140, 40, 0.05)', borderColor: 'rgba(242, 140, 40, 0.3)' }}>
        <h2 className="text-2xl font-semibold mb-4" style={{ color: 'var(--text)' }}>Quick Navigation</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          <li><a href="#notes" className="transition-colors" style={{ color: 'var(--primary)' }} onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'} onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}>→ Managing Notes</a></li>
          <li><a href="#search" className="transition-colors" style={{ color: 'var(--primary)' }} onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'} onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}>→ Search & Filters</a></li>
          <li><a href="#bulk" className="transition-colors" style={{ color: 'var(--primary)' }} onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'} onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}>→ Bulk Operations</a></li>
          <li><a href="#api" className="transition-colors" style={{ color: 'var(--primary)' }} onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'} onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}>→ API Endpoints</a></li>
          <li><a href="#tags" className="transition-colors" style={{ color: 'var(--primary)' }} onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'} onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}>→ Tag Management</a></li>
          <li><a href="#stats" className="transition-colors" style={{ color: 'var(--primary)' }} onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'} onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}>→ Statistics</a></li>
        </ul>
      </div>

      {/* Notes Management */}
      <section id="notes" className="space-y-4 scroll-mt-8">
        <h2 className="text-2xl font-bold border-b pb-3" style={{ color: 'var(--text)', borderBottomColor: 'rgba(242, 140, 40, 0.2)' }}>📝 Managing Notes</h2>
        
        <div className="space-y-3">
          <div className="p-4 rounded-lg border" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.2)' }}>
            <h3 className="font-semibold" style={{ color: 'var(--text)' }}>View Notes</h3>
            <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Navigate to <strong>Manage Notes</strong> to view all notes in the system. Notes are displayed
              with their UUID, title, user ID, and creation date.
            </p>
          </div>

          <div className="p-4 rounded-lg border" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.2)' }}>
            <h3 className="font-semibold" style={{ color: 'var(--text)' }}>Create New Note</h3>
            <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Click <strong>"New Note"</strong> button. Enter:
              <ul className="list-disc list-inside mt-2 text-xs space-y-1" style={{ color: 'rgba(255,255,255,0.6)' }}>
                <li><strong>User ID</strong>: Who owns this note</li>
                <li><strong>Title</strong>: Note title (required)</li>
                <li><strong>Content</strong>: Note body (required)</li>
              </ul>
              ℹ️ <em>Tags are NOT available when creating notes.</em>
            </p>
          </div>

          <div className="p-4 rounded-lg border" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.2)' }}>
            <h3 className="font-semibold" style={{ color: 'var(--text)' }}>Edit Note</h3>
            <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Click <strong>Edit</strong> on any note to:
              <ul className="list-disc list-inside mt-2 text-xs space-y-1" style={{ color: 'rgba(255,255,255,0.6)' }}>
                <li>Modify title and content</li>
                <li>View and copy UUID (read-only)</li>
                <li>Manage tags (for existing notes)</li>
                <li>View User ID (cannot change after creation)</li>
              </ul>
            </p>
          </div>

          <div className="p-4 rounded-lg border" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.2)' }}>
            <h3 className="font-semibold" style={{ color: 'var(--text)' }}>Delete Note</h3>
            <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Click <strong>Delete</strong> button. You'll be asked for confirmation before permanent deletion.
            </p>
          </div>
        </div>
      </section>

      {/* Search & Filters */}
      <section id="search" className="space-y-4 scroll-mt-8">
        <h2 className="text-2xl font-bold border-b pb-3" style={{ color: 'var(--text)', borderBottomColor: 'rgba(242, 140, 40, 0.2)' }}>🔍 Search & Filters</h2>
        
        <div className="space-y-3">
          <div className="p-4 rounded-lg border" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.2)' }}>
            <h3 className="font-semibold" style={{ color: 'var(--text)' }}>Search by Title</h3>
            <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Use the search box at the top to find notes by title. Supports partial matches and is
              case-insensitive.
            </p>
          </div>

          <div className="p-4 rounded-lg border" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.2)' }}>
            <h3 className="font-semibold" style={{ color: 'var(--text)' }}>Search by UUID</h3>
            <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Switch the dropdown to "Search by UUID" to find a specific note by its unique identifier.
              Each note has a UUID that can be copied with one click.
            </p>
            <code className="block p-2 mt-2 text-xs font-mono border rounded" style={{ backgroundColor: 'var(--bg)', borderColor: 'rgba(242, 140, 40, 0.2)', color: 'var(--primary)' }}>
              Example: 550e8400-e29b-41d4-a716-446655440000
            </code>
          </div>

          <div className="p-4 rounded-lg border" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.2)' }}>
            <h3 className="font-semibold" style={{ color: 'var(--text)' }}>Filter by User ID</h3>
            <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Enter a User ID in the filter box to show only notes from that user. Supports exact matches.
            </p>
          </div>
        </div>
      </section>

      {/* Bulk Operations */}
      <section id="bulk" className="space-y-4 scroll-mt-8">
        <h2 className="text-2xl font-bold border-b pb-3" style={{ color: 'var(--text)', borderBottomColor: 'rgba(242, 140, 40, 0.2)' }}>⚡ Bulk Operations</h2>
        
        <div className="border rounded p-4 mb-4" style={{ backgroundColor: 'rgba(251, 146, 60, 0.1)', borderColor: 'rgba(251, 146, 60, 0.3)' }}>
          <p className="text-sm" style={{ color: '#fed7aa' }}>
            ⚠️ <strong>Caution:</strong> Bulk operations affect multiple notes at once and <strong>cannot be undone</strong>.
            Always preview before confirming deletion.
          </p>
        </div>

        <div className="space-y-3">
          <div className="p-4 rounded-lg border" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.2)' }}>
            <h3 className="font-semibold" style={{ color: 'var(--text)' }}>Delete by Conditions</h3>
            <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Go to <strong>Moderation Tools → Bulk Delete</strong>. You can delete notes matching:
              <ul className="list-disc list-inside mt-2 text-xs space-y-1" style={{ color: 'rgba(255,255,255,0.6)' }}>
                <li><strong>User ID</strong>: Delete all notes from a specific user</li>
                <li><strong>Title Pattern</strong>: Use regex to match titles</li>
                <li><strong>UUID</strong>: Delete a specific note</li>
              </ul>
            </p>
          </div>

          <div className="p-4 rounded-lg border" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.2)' }}>
            <h3 className="font-semibold" style={{ color: 'var(--text)' }}>Preview Before Delete</h3>
            <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Always click <strong>"Preview Results"</strong> first to see which notes will be deleted.
              Review the list carefully before confirming.
            </p>
          </div>

          <div className="p-4 rounded-lg border" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.2)' }}>
            <h3 className="font-semibold" style={{ color: 'var(--text)' }}>Regex Patterns</h3>
            <p className="text-sm mt-1 mb-2" style={{ color: 'rgba(255,255,255,0.6)' }}>
              For title matching, use regex patterns:
            </p>
            <ul className="text-xs space-y-1 font-mono p-2 rounded border" style={{ backgroundColor: 'var(--bg)', borderColor: 'rgba(242, 140, 40, 0.2)', color: 'rgba(255,255,255,0.7)' }}>
              <li><strong>test.*</strong> - Titles starting with "test"</li>
              <li><strong>.*spam.*</strong> - Titles containing "spam"</li>
              <li><strong>^Draft</strong> - Titles beginning exactly with "Draft"</li>
            </ul>
          </div>
        </div>
      </section>

      {/* API Endpoints */}
      <section id="api" className="space-y-4 scroll-mt-8">
        <h2 className="text-2xl font-bold border-b pb-3" style={{ color: 'var(--text)', borderBottomColor: 'rgba(242, 140, 40, 0.2)' }}>🔗 API Endpoints</h2>
        
        <div className="space-y-3">
          <div className="p-4 rounded-lg border" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.2)' }}>
            <h3 className="font-semibold text-sm" style={{ color: 'var(--text)' }}>GET /api/notes</h3>
            <p className="text-xs mt-1 mb-2" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Fetch notes with pagination and filtering
            </p>
            <code className="block p-2 text-xs font-mono border rounded overflow-auto" style={{ backgroundColor: 'var(--bg)', borderColor: 'rgba(242, 140, 40, 0.2)', color: 'var(--primary)' }}>
              /api/notes?page=1&limit=10&search=title&user_id=user123&uuid=uuid123
            </code>
          </div>

          <div className="p-4 rounded-lg border" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.2)' }}>
            <h3 className="font-semibold text-sm" style={{ color: 'var(--text)' }}>POST /api/notes</h3>
            <p className="text-xs mt-1 mb-2" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Create a new note
            </p>
            <code className="block p-2 text-xs font-mono border rounded overflow-auto" style={{ backgroundColor: 'var(--bg)', borderColor: 'rgba(242, 140, 40, 0.2)', color: 'var(--primary)' }}>
{`{
  "title": "Note Title",
  "content": "Note content",
  "user_id": "user123"
}`}
            </code>
          </div>

          <div className="p-4 rounded-lg border" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.2)' }}>
            <h3 className="font-semibold text-sm" style={{ color: 'var(--text)' }}>POST /api/notes/delete-batch</h3>
            <p className="text-xs mt-1 mb-2" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Delete multiple notes with conditions
            </p>
            <code className="block p-2 text-xs font-mono border rounded overflow-auto" style={{ backgroundColor: 'var(--bg)', borderColor: 'rgba(242, 140, 40, 0.2)', color: 'var(--primary)' }}>
{`{
  "conditions": {
    "user_id": "user123",
    "title": "pattern"
  }
}`}
            </code>
          </div>

          <div className="p-4 rounded-lg border" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.2)' }}>
            <h3 className="font-semibold text-sm" style={{ color: 'var(--text)' }}>GET /api/stats</h3>
            <p className="text-xs mt-1 mb-2" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Get system statistics and analytics
            </p>
          </div>

          <div className="p-4 rounded-lg border" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.2)' }}>
            <h3 className="font-semibold text-sm" style={{ color: 'var(--text)' }}>GET /api/health</h3>
            <p className="text-xs mt-1 mb-2" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Check system health and connectivity
            </p>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section id="stats" className="space-y-4 scroll-mt-8">
        <h2 className="text-2xl font-bold border-b pb-3" style={{ color: 'var(--text)', borderBottomColor: 'rgba(242, 140, 40, 0.2)' }}>📊 Statistics</h2>
        
        <div className="space-y-3">
          <div className="p-4 rounded-lg border" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.2)' }}>
            <h3 className="font-semibold" style={{ color: 'var(--text)' }}>Dashboard Metrics</h3>
            <ul className="text-sm mt-2 space-y-1" style={{ color: 'rgba(255,255,255,0.6)' }}>
              <li>• <strong>Total Notes</strong>: All notes in the system</li>
              <li>• <strong>Unique Users</strong>: Number of users who have created notes</li>
              <li>• <strong>Total Tags</strong>: Available tags in the system</li>
              <li>• <strong>Last 24 Hours</strong>: Notes created in the past day</li>
              <li>• <strong>Average Note Length</strong>: Mean character count per note</li>
              <li>• <strong>Top Users</strong>: Users with most notes</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Tags */}
      <section id="tags" className="space-y-4 scroll-mt-8">
        <h2 className="text-2xl font-bold border-b pb-3" style={{ color: 'var(--text)', borderBottomColor: 'rgba(242, 140, 40, 0.2)' }}>🏷️ Tag Management</h2>
        
        <div className="space-y-3">
          <div className="p-4 rounded-lg border" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.2)' }}>
            <h3 className="font-semibold" style={{ color: 'var(--text)' }}>Create Tags</h3>
            <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Go to <strong>Manage Tags</strong> and click <strong>"New Tag"</strong> to create tags for organizing notes.
            </p>
          </div>

          <div className="p-4 rounded-lg border" style={{ backgroundColor: 'var(--bg2)', borderColor: 'rgba(242, 140, 40, 0.2)' }}>
            <h3 className="font-semibold" style={{ color: 'var(--text)' }}>Assign Tags to Notes</h3>
            <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.6)' }}>
              When <strong>editing a note</strong>, you can assign tags by checking the boxes next to tag names.
              Tags cannot be added when creating new notes, only during editing.
            </p>
          </div>
        </div>
      </section>

      {/* Tips */}
      <section className="border rounded-lg p-6" style={{ backgroundColor: 'rgba(34, 197, 94, 0.05)', borderColor: 'rgba(34, 197, 94, 0.3)' }}>
        <h2 className="text-2xl font-bold mb-4" style={{ color: 'rgba(134, 239, 172, 0.9)' }}>💡 Pro Tips</h2>
        <ul className="space-y-2 text-sm" style={{ color: 'rgba(134, 239, 172, 0.85)' }}>
          <li>✓ Use UUIDs to reliably reference specific notes across different systems</li>
          <li>✓ Filter by User ID before bulk operations to target specific users</li>
          <li>✓ Always preview bulk deletions - they are permanent!</li>
          <li>✓ Check system health regularly from the Health dashboard</li>
          <li>✓ Copy UUIDs clicking the copy button for easy sharing</li>
          <li>✓ Pagination loads 10 notes per page by default</li>
        </ul>
      </section>

      {/* Footer */}
      <div className="text-center text-sm py-6 border-t" style={{ borderTopColor: 'rgba(242, 140, 40, 0.2)', color: 'rgba(255,255,255,0.4)' }}>
        <p>SilverNote Admin Dashboard v1.0</p>
        <p>For support, contact your system administrator</p>
      </div>
    </div>
  );
}

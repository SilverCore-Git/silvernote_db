export default function Home() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg)' }}>
      {/* Header */}
      <div className="border-b" style={{ borderColor: 'rgba(242, 140, 40, 0.2)', backgroundColor: 'var(--bg2)' }}>
        <div className="max-w-7xl mx-auto px-6 py-12">
          <h1 className="text-5xl font-bold mb-2" style={{ color: 'var(--text)' }}>
            SilverNote Admin
          </h1>
          <p className="text-lg" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Powerful moderation and management tools for SilverNote
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {/* Notes Management */}
          <div
            className="rounded-xl p-6 border transition-all duration-300 hover:shadow-lg hover:scale-105 cursor-pointer group"
            style={{
              backgroundColor: 'var(--bg2)',
              borderColor: 'rgba(242, 140, 40, 0.3)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(242, 140, 40, 0.05)';
              e.currentTarget.style.borderColor = 'var(--primary)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--bg2)';
              e.currentTarget.style.borderColor = 'rgba(242, 140, 40, 0.3)';
            }}
          >
            <h2 className="text-2xl font-semibold mb-2" style={{ color: 'var(--primary)' }}>
              📝 Notes Management
            </h2>
            <p className="text-sm mb-4" style={{ color: 'rgba(255,255,255,0.6)' }}>
              View, search, edit and manage all notes
            </p>
            <ul className="space-y-2 text-sm mb-4" style={{ color: 'rgba(255,255,255,0.7)' }}>
              <li>✓ Search by title or UUID</li>
              <li>✓ Filter by user ID</li>
              <li>✓ Create and edit notes</li>
              <li>✓ Individual delete</li>
            </ul>
            <a href="/admin/notes" className="text-sm font-medium" style={{ color: 'var(--primary)' }}>
              → Manage Notes
            </a>
          </div>

          {/* Tags Management */}
          <div
            className="rounded-xl p-6 border transition-all duration-300 hover:shadow-lg hover:scale-105 cursor-pointer group"
            style={{
              backgroundColor: 'var(--bg2)',
              borderColor: 'rgba(242, 140, 40, 0.3)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(242, 140, 40, 0.05)';
              e.currentTarget.style.borderColor = 'var(--primary)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--bg2)';
              e.currentTarget.style.borderColor = 'rgba(242, 140, 40, 0.3)';
            }}
          >
            <h2 className="text-2xl font-semibold mb-2" style={{ color: 'var(--primary)' }}>
              🏷️ Tags Management
            </h2>
            <p className="text-sm mb-4" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Create, modify and organize tags
            </p>
            <ul className="space-y-2 text-sm mb-4" style={{ color: 'rgba(255,255,255,0.7)' }}>
              <li>✓ Create new tags</li>
              <li>✓ Edit tag colors</li>
              <li>✓ Manage tag names</li>
              <li>✓ Tag filtering</li>
            </ul>
            <a href="/admin/tags" className="text-sm font-medium" style={{ color: 'var(--primary)' }}>
              → Manage Tags
            </a>
          </div>

          {/* Moderation Tools */}
          <div
            className="rounded-xl p-6 border transition-all duration-300 hover:shadow-lg hover:scale-105 cursor-pointer group"
            style={{
              backgroundColor: 'rgba(242, 140, 40, 0.05)',
              borderColor: 'var(--primary)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(242, 140, 40, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(242, 140, 40, 0.05)';
            }}
          >
            <h2 className="text-2xl font-semibold mb-2" style={{ color: 'var(--primary)' }}>
              🛠️ Moderation Tools
            </h2>
            <p className="text-sm mb-4" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Advanced bulk operations and statistics
            </p>
            <ul className="space-y-2 text-sm mb-4" style={{ color: 'rgba(255,255,255,0.7)' }}>
              <li>✓ Bulk delete with conditions</li>
              <li>✓ Dashboard statistics</li>
              <li>✓ User management</li>
              <li>✓ Advanced filters</li>
            </ul>
            <a href="/admin/tools" className="text-sm font-medium" style={{ color: 'var(--primary)' }}>
              → Access Tools
            </a>
          </div>

          {/* Statistics */}
          <div
            className="rounded-xl p-6 border transition-all duration-300 hover:shadow-lg hover:scale-105 cursor-pointer"
            style={{
              backgroundColor: 'var(--bg2)',
              borderColor: 'rgba(242, 140, 40, 0.3)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(242, 140, 40, 0.05)';
              e.currentTarget.style.borderColor = 'var(--primary)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--bg2)';
              e.currentTarget.style.borderColor = 'rgba(242, 140, 40, 0.3)';
            }}
          >
            <h2 className="text-2xl font-semibold mb-2" style={{ color: 'var(--primary)' }}>
              📊 Statistics
            </h2>
            <p className="text-sm mb-4" style={{ color: 'rgba(255,255,255,0.6)' }}>
              View system metrics and analytics
            </p>
            <ul className="space-y-2 text-sm mb-4" style={{ color: 'rgba(255,255,255,0.7)' }}>
              <li>✓ Total notes count</li>
              <li>✓ Active users</li>
              <li>✓ Recent activity</li>
              <li>✓ Storage usage</li>
            </ul>
            <a href="/admin/stats" className="text-sm font-medium" style={{ color: 'var(--primary)' }}>
              → View Stats
            </a>
          </div>

          {/* System Health */}
          <div
            className="rounded-xl p-6 border transition-all duration-300 hover:shadow-lg hover:scale-105 cursor-pointer"
            style={{
              backgroundColor: 'var(--bg2)',
              borderColor: 'rgba(242, 140, 40, 0.3)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(242, 140, 40, 0.05)';
              e.currentTarget.style.borderColor = 'var(--primary)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--bg2)';
              e.currentTarget.style.borderColor = 'rgba(242, 140, 40, 0.3)';
            }}
          >
            <h2 className="text-2xl font-semibold mb-2" style={{ color: 'var(--primary)' }}>
              ⚙️ System Health
            </h2>
            <p className="text-sm mb-4" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Monitor database and API status
            </p>
            <ul className="space-y-2 text-sm mb-4" style={{ color: 'rgba(255,255,255,0.7)' }}>
              <li>✓ Database connectivity</li>
              <li>✓ API endpoints</li>
              <li>✓ Response times</li>
              <li>✓ Error logs</li>
            </ul>
            <a href="/admin/health" className="text-sm font-medium" style={{ color: 'var(--primary)' }}>
              → Check Health
            </a>
          </div>

          {/* Documentation */}
          <div
            className="rounded-xl p-6 border transition-all duration-300 hover:shadow-lg hover:scale-105 cursor-pointer"
            style={{
              backgroundColor: 'var(--bg2)',
              borderColor: 'rgba(242, 140, 40, 0.3)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(242, 140, 40, 0.05)';
              e.currentTarget.style.borderColor = 'var(--primary)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--bg2)';
              e.currentTarget.style.borderColor = 'rgba(242, 140, 40, 0.3)';
            }}
          >
            <h2 className="text-2xl font-semibold mb-2" style={{ color: 'var(--primary)' }}>
              📚 Documentation
            </h2>
            <p className="text-sm mb-4" style={{ color: 'rgba(255,255,255,0.6)' }}>
              API guides and admin reference
            </p>
            <ul className="space-y-2 text-sm mb-4" style={{ color: 'rgba(255,255,255,0.7)' }}>
              <li>✓ API endpoints</li>
              <li>✓ Admin guide</li>
              <li>✓ FAQ</li>
              <li>✓ Troubleshooting</li>
            </ul>
            <a href="/admin/docs" className="text-sm font-medium" style={{ color: 'var(--primary)' }}>
              → Read Docs
            </a>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="rounded-xl p-8 border" style={{ backgroundColor: 'rgba(242, 140, 40, 0.05)', borderColor: 'var(--primary)' }}>
          <h3 className="text-2xl font-semibold mb-6" style={{ color: 'var(--text)' }}>Quick Access</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 rounded-lg" style={{ backgroundColor: 'var(--bg2)' }}>
              <div className="text-3xl font-bold mb-2" style={{ color: 'var(--primary)' }}>~</div>
              <div className="text-xs" style={{ color: 'rgba(255,255,255,0.6)' }}>Total Notes</div>
            </div>
            <div className="text-center p-4 rounded-lg" style={{ backgroundColor: 'var(--bg2)' }}>
              <div className="text-3xl font-bold mb-2" style={{ color: 'var(--primary)' }}>~</div>
              <div className="text-xs" style={{ color: 'rgba(255,255,255,0.6)' }}>Active Users</div>
            </div>
            <div className="text-center p-4 rounded-lg" style={{ backgroundColor: 'var(--bg2)' }}>
              <div className="text-3xl font-bold mb-2" style={{ color: 'var(--primary)' }}>~</div>
              <div className="text-xs" style={{ color: 'rgba(255,255,255,0.6)' }}>Total Tags</div>
            </div>
            <div className="text-center p-4 rounded-lg" style={{ backgroundColor: 'var(--bg2)' }}>
              <div className="text-3xl font-bold mb-2" style={{ color: 'var(--primary)' }}>~</div>
              <div className="text-xs" style={{ color: 'rgba(255,255,255,0.6)' }}>Last 24h</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

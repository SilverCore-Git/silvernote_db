export default function Home() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Welcome to SilverNote Admin</h1>
        <p className="mt-2 text-gray-600">
          Manage your notes and tags efficiently with this admin panel.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-gray-200 rounded-lg p-6 space-y-3">
          <h2 className="text-xl font-semibold text-gray-900">Quick Links</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/admin/notes" className="text-blue-600 hover:underline">
                → Manage Notes
              </a>
            </li>
            <li>
              <a href="/admin/tags" className="text-blue-600 hover:underline">
                → Manage Tags
              </a>
            </li>
          </ul>
        </div>

        <div className="border border-gray-200 rounded-lg p-6 space-y-3">
          <h2 className="text-xl font-semibold text-gray-900">Features</h2>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>✓ Search and filter notes</li>
            <li>✓ Edit notes with tag management</li>
            <li>✓ Create and modify tags</li>
            <li>✓ Pagination support</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

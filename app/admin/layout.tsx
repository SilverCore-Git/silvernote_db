'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Settings,
  BarChart3,
  FileText,
  Tag,
  Zap,
  Heart,
  Activity,
  Home,
} from 'lucide-react';

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: Home },
  { href: '/admin/notes', label: 'Notes', icon: FileText },
  { href: '/admin/tags', label: 'Tags', icon: Tag },
  { href: '/admin/tools', label: 'Moderation', icon: Zap },
  { href: '/admin/stats', label: 'Statistics', icon: BarChart3 },
  { href: '/admin/health', label: 'System Health', icon: Activity },
  { href: '/admin/docs', label: 'Documentation', icon: BookOpen },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex h-screen" style={{ backgroundColor: 'var(--bg)' }}>
      {/* Sidebar */}
      <aside className="w-64 overflow-y-auto flex flex-col" style={{ backgroundColor: 'var(--bg2)' }}>
        {/* Logo */}
        <div className="p-6 border-b" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
          <div className="flex items-center gap-2">
            <Heart className="h-6 w-6" style={{ color: 'var(--primary)' }} />
            <div>
              <h1 className="font-bold text-lg" style={{ color: 'var(--text)' }}>SilverNote</h1>
              <p className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>Admin Dashboard</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');

            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-4 py-2 rounded-lg transition-colors"
                style={{
                  backgroundColor: isActive ? 'var(--primary)' : 'transparent',
                  color: isActive ? 'var(--bg)' : 'rgba(255,255,255,0.7)',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = 'rgba(242, 140, 40, 0.1)';
                    e.currentTarget.style.color = 'var(--primary)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = 'rgba(255,255,255,0.7)';
                  }
                }}
              >
                <Icon className="h-5 w-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>v1.0.0</p>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>© 2026 SilverNote</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto" style={{ backgroundColor: 'var(--bg)' }}>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}

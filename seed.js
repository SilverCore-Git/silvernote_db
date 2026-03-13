// Seed data for SilverNote Admin
// Import this into MongoDB to get started with sample data

db.createCollection("tags");
db.createCollection("notes");

// Insert sample tags
db.tags.insertMany([
  {
    uuid: "tag-001",
    id: 1,
    active: true,
    name: "📌 Important",
    color: "#ef4444",
    user_id: "user-demo-1",
    createdAt: new Date()
  },
  {
    uuid: "tag-002",
    id: 2,
    active: true,
    name: "💼 Work",
    color: "#3b82f6",
    user_id: "user-demo-1",
    createdAt: new Date()
  },
  {
    uuid: "tag-003",
    id: 3,
    active: true,
    name: "🎯 Goal",
    color: "#10b981",
    user_id: "user-demo-1",
    createdAt: new Date()
  },
  {
    uuid: "tag-004",
    id: 4,
    active: true,
    name: "📚 Learning",
    color: "#f59e0b",
    user_id: "user-demo-1",
    createdAt: new Date()
  },
  {
    uuid: "tag-005",
    id: 5,
    active: false,
    name: "⏳ Archive",
    color: "#6b7280",
    user_id: "user-demo-1",
    createdAt: new Date()
  }
]);

// Insert sample notes
db.notes.insertMany([
  {
    uuid: "note-001",
    icon: "📝",
    pinned: true,
    title: "Getting Started with SilverNote Admin",
    content: "Welcome to the SilverNote Admin Panel! This is a comprehensive admin interface for managing notes and tags stored in MongoDB.\n\nKey features:\n- Create, read, update, delete notes and tags\n- Search and filter notes by text and user\n- Organize notes with multiple tags\n- Responsive design with Tailwind CSS",
    date: new Date("2024-01-15").toISOString(),
    user_id: "user-demo-1",
    tags: [1, 2],
    lastSaveAt: new Date().toISOString(),
    content_type: "markdown"
  },
  {
    uuid: "note-002",
    icon: "💡",
    pinned: false,
    title: "Project Ideas for Q1 2024",
    content: "1. Implement user authentication\n2. Add real-time collaboration features\n3. Create mobile app version\n4. Setup automated backups\n5. Performance optimization",
    date: new Date("2024-01-20").toISOString(),
    user_id: "user-demo-1",
    tags: [2, 3],
    lastSaveAt: new Date().toISOString(),
    content_type: "text"
  },
  {
    uuid: "note-003",
    icon: "📚",
    pinned: false,
    title: "MongoDB Best Practices",
    content: "Connection pooling:\n- Use MongoDB Atlas for production\n- Enable connection pooling\n- Set appropriate pool size\n\nIndexing:\n- Index frequently queried fields\n- Avoid unnecessary indexes\n- Monitor index performance\n\nData Modeling:\n- Denormalize when appropriate\n- Use embedded vs referenced documents\n- Plan for scalability",
    date: new Date("2024-01-10").toISOString(),
    user_id: "user-demo-1",
    tags: [4],
    lastSaveAt: new Date().toISOString(),
    content_type: "markdown"
  },
  {
    uuid: "note-004",
    icon: "🎯",
    pinned: false,
    title: "Weekly Meeting Notes - Jan 22",
    content: "Attendees: Team leads, Product manager, Engineering lead\n\nTopics discussed:\n- Q1 roadmap approval\n- Budget allocation for new tools\n- Timeline for next release\n\nAction items:\n- Design team: Finalize new dashboard mockups\n- Backend: Setup performance monitoring\n- Frontend: Begin migration to React 18",
    date: new Date("2024-01-22").toISOString(),
    user_id: "user-demo-1",
    tags: [1, 2],
    lastSaveAt: new Date().toISOString(),
    content_type: "text"
  },
  {
    uuid: "note-005",
    icon: "🚀",
    pinned: false,
    title: "Deployment Checklist",
    content: "Pre-deployment:\n✅ All tests passing\n✅ Code review completed\n✅ Security audit done\n✅ Performance benchmarks acceptable\n\nDeployment:\n□ Database migrations\n□ Environment variables configured\n□ CDN cache cleared\n□ Monitoring activated\n\nPost-deployment:\n□ Smoke tests in production\n□ User feedback collection\n□ Performance monitoring\n□ Incident response plan ready",
    date: new Date("2024-01-25").toISOString(),
    user_id: "user-demo-1",
    tags: [2],
    lastSaveAt: new Date().toISOString(),
    content_type: "markdown"
  },
  {
    uuid: "note-006",
    icon: "💻",
    pinned: false,
    title: "Technical Debt - January Review",
    content: "Critical:\n- Refactor authentication middleware (2 weeks)\n- Update deprecated dependencies (3 days)\n\nHigh Priority:\n- Add comprehensive error logging\n- Optimize database queries\n- Implement caching strategy\n\nMedium Priority:\n- Code documentation\n- Unit test coverage improvement\n- Tech stack evaluation",
    date: new Date("2024-01-18").toISOString(),
    user_id: "user-demo-1",
    tags: [2, 3],
    lastSaveAt: new Date().toISOString(),
    content_type: "markdown"
  }
]);

// Create indexes
db.notes.createIndex({ user_id: 1 });
db.notes.createIndex({ title: "text", content: "text" });
db.notes.createIndex({ uuid: 1 });

db.tags.createIndex({ user_id: 1 });
db.tags.createIndex({ uuid: 1 });

print("✅ Seed data inserted successfully!");
print("Total tags: " + db.tags.countDocuments());
print("Total notes: " + db.notes.countDocuments());

// Import this with: mongosh < data.js
// Or: use silvernote < data.js

use silvernote;

// Clear existing data
db.notes.deleteMany({});
db.tags.deleteMany({});

// Insert tags
print("📌 Inserting tags...");
const tagsResult = db.tags.insertMany([
  {
    uuid: "tag-important-001",
    id: 1,
    active: true,
    name: "🔴 Important",
    color: "#ef4444",
    user_id: "user-demo",
    createdAt: new Date()
  },
  {
    uuid: "tag-work-002",
    id: 2,
    active: true,
    name: "💼 Work",
    color: "#3b82f6",
    user_id: "user-demo",
    createdAt: new Date()
  },
  {
    uuid: "tag-personal-003",
    id: 3,
    active: true,
    name: "👤 Personal",
    color: "#ec4899",
    user_id: "user-demo",
    createdAt: new Date()
  }
]);

print("✅ Tags inserted: " + tagsResult.insertedIds.length);

// Insert notes
print("\n📝 Inserting notes...");
const notesResult = db.notes.insertMany([
  {
    uuid: "note-abc123",
    icon: "📝",
    pinned: true,
    title: "Welcome to SilverNote Admin",
    content: `# Welcome! 👋

This is a sample note to get you started with SilverNote Admin Panel.

## Features Available:
- Create and manage notes
- Organize with tags
- Search and filter
- Edit multiple notes
- Delete unwanted notes

## Getting Started:
1. Browse the Notes tab
2. Click "Edit" or "Delete" on any note
3. Use the search box to find notes
4. Click "New Note" to create notes

Happy note-taking! 📌`,
    date: "2024-01-25T08:00:00Z",
    user_id: "user-demo",
    tags: [1],
    lastSaveAt: "2024-01-25T14:30:00Z",
    content_type: "markdown"
  },
  {
    uuid: "note-xyz789",
    icon: "💡",
    pinned: false,
    title: "Project Ideas",
    content: `# Q1 2024 Project Ideas

## Phase 1 (January - February)
- [ ] Feature A
- [ ] Feature B
- [ ] User testing

## Phase 2 (March)
- [ ] Optimization
- [ ] Documentation
- [ ] Release

## Resources Needed
- 2 developers
- 1 designer
- Budget: $10,000`,
    date: "2024-01-20T10:30:00Z",
    user_id: "user-demo",
    tags: [2],
    lastSaveAt: "2024-01-24T16:00:00Z",
    content_type: "markdown"
  },
  {
    uuid: "note-memo456",
    icon: "📌",
    pinned: false,
    title: "Team Meeting - Jan 25",
    content: `Meeting held with team leads

Agenda:
1. Q1 roadmap review - DONE
2. Budget allocation - PENDING
3. New tools evaluation - APPROVED

Action Items:
- John: Complete mockups by Jan 30
- Sarah: Setup monitoring stack
- Bob: Performance benchmarks

Next meeting: Feb 1, 10:00 AM`,
    date: "2024-01-25T15:00:00Z",
    user_id: "user-demo",
    tags: [1, 2],
    lastSaveAt: "2024-01-25T15:30:00Z",
    content_type: "text"
  },
  {
    uuid: "note-personal001",
    icon: "🎯",
    pinned: false,
    title: "Personal Goals",
    content: `Goals for this quarter:
- Learn Docker & Kubernetes
- Read 2 technical books
- Contribute to open source
- Improve typing speed

Progress:
- Docker course 30% done
- Read "Clean Code" ✓
- Contributed to 1 project
- Speed: 70 WPM (target: 90)`,
    date: "2024-01-15T09:00:00Z",
    user_id: "user-demo",
    tags: [3],
    lastSaveAt: "2024-01-15T09:00:00Z",
    content_type: "text"
  }
]);

print("✅ Notes inserted: " + notesResult.insertedIds.length);

// Create indexes
print("\n🔧 Creating indexes...");
db.notes.createIndex({ user_id: 1 });
db.notes.createIndex({ title: "text", content: "text" });
db.notes.createIndex({ uuid: 1 });
db.notes.createIndex({ date: -1 });

db.tags.createIndex({ user_id: 1 });
db.tags.createIndex({ uuid: 1 });
db.tags.createIndex({ id: 1 });

print("✅ Indexes created");

// Display statistics
print("\n📊 Database Statistics:");
print("Total tags: " + db.tags.countDocuments());
print("Total notes: " + db.notes.countDocuments());

// Show sample data
print("\n📋 Sample tags:");
db.tags.find().pretty();

print("\n📝 Sample notes (titles only):");
db.notes.find({}, { title: 1, user_id: 1, tags: 1 }).pretty();

print("\n✨ Data import complete!");

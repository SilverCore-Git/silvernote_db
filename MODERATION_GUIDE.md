# 🎯 SilverNote Admin - Quick Start Guide

## Welcome to the SilverNote Moderation Dashboard!

This guide will help you get started with basic moderation tasks.

---

## 📍 Navigation

The sidebar on the left contains all main sections:

| Section | Purpose |
|---------|---------|
| 🏠 Dashboard | Overview & stats |
| 📝 Notes | Manage all notes |
| 🏷️ Tags | Manage note tags |
| ⚡ Moderation | Bulk operations |
| 📊 Statistics | System metrics |
| 💚 Health | System status |
| 📚 Docs | Full documentation |

---

## 🔧 Common Tasks

### Task 1: Find a Specific Note

1. Go to **📝 Notes**
2. Switch search type to "**Search by UUID**" (if you have UUID)
   - Or use "**Search by Title**" for keyword search
3. Enter the UUID or keyword
4. Click or press Enter to search
5. Results appear in the table

### Task 2: Create a New Note

1. Click **"New Note"** button (top right)
2. Fill in:
   - **User ID**: Who should own this note (required)
   - **Title**: Note title (required)
   - **Content**: Note text (required)
3. Click **"Save"**
4. ⚠️ Note: Tags cannot be assigned during creation

### Task 3: Edit a Existing Note

1. Go to **📝 Notes**
2. Find the note in the table
3. Click **"Edit"** button
4. Modify title, content, or manage tags
5. Click **"Save"**

### Task 4: Delete a Single Note

1. Go to **📝 Notes**
2. Find the note in the table
3. Click **"Delete"** button
4. Confirm when asked
5. Note is immediately deleted (permanent!)

### Task 5: Bulk Delete Notes by User

1. Go to **⚡ Moderation Tools**
2. Click **"Bulk Delete"** tab (if not already selected)
3. Enter **User ID** in the filter field
4. Click **"Preview Results"**
5. Review the list of notes to be deleted
6. If correct, click **"Confirm Delete"**
7. ⚠️ This action is PERMANENT

### Task 6: Check System Status

1. Go to **💚 System Health**
2. Check the status badges:
   - 🟢 Green = All good
   - 🟡 Yellow = Warning (slow response)
   - 🔴 Red = Error (issue detected)
3. Details show database ping and API response times

### Task 7: View Statistics

1. Go to **📊 Statistics**
2. See:
   - Total notes count
   - Active users
   - Recent activity
   - Top users ranking
3. Click **"Refresh"** button to update data

---

## 💡 Pro Tips

✅ **Always preview before bulk deleting** - You can't undo it!

✅ **Use UUID for exact matches** - More reliable than searching by title

✅ **Copy UUID button** - Click the copy icon next to UUID for easy sharing

✅ **Filter by User ID** - Narrow down results before bulk operations

✅ **Check health regularly** - Monitor system status

✅ **Use regex patterns** - For advanced title matching in bulk delete

---

## 🚨 Important Safety Rules

1. **Bulk operations are permanent** - Always preview first
2. **User ID cannot be changed** - Set it correctly on creation
3. **Delete operations don't show confirmation dialog** - Be careful!
4. **Max limit** - Bulk delete limited to 10,000 notes per operation

---

## 🔍 Search Filters Explained

### By Title (Default)
- Searches in note titles and content
- Case-insensitive (matches "Test", "test", "TEST")
- Partial matches work ("note" matches "my note here")

### By UUID
- Exact match only
- Find specific notes by unique ID
- Example: `550e8400-e29b-41d4-a716-446655440000`

### By User ID
- Filter all shown notes to specific user
- Shows only notes from that user
- Useful before bulk operations

---

## 📞 Troubleshooting

**Q: I created a note but tags don't show**
A: Tags can only be assigned when editing a note, not on creation.

**Q: Can I undo a deletion?**
A: No, deletions are permanent. Always preview first!

**Q: Why can't I change the User ID after creation?**
A: It's locked for data integrity. Create a new note if needed.

**Q: How do I search with patterns?**
A: Use regex patterns in bulk delete title field: `test.*` or `.*spam.*`

**Q: The health check shows red**
A: Check your database connection. Click "Check Now" to refresh.

---

## 🎓 Next Steps

1. Read the full **📚 Documentation** for advanced features
2. Explore the **⚡ Moderation Tools** for bulk operations
3. Monitor **📊 Statistics** regularly
4. Check **💚 System Health** if issues arise

---

## 🆘 Need Help?

- Click **"Documentation"** in the sidebar for full guide
- Check the Health dashboard if something seems wrong
- All endpoints are documented in the Docs section

---

**Last Updated**: March 16, 2026  
**Version**: 1.0.0  
**Status**: ✅ Ready to Use

Happy moderating! 🚀

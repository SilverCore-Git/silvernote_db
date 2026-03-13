#!/bin/bash

# SilverNote Admin - API Testing Script
# Usage: bash test-api.sh

API="http://localhost:3000/api"
USER_ID="user-demo"

echo "🧪 SilverNote Admin - API Testing"
echo "=================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Helper function
test_endpoint() {
    local method=$1
    local endpoint=$2
    local data=$3
    local description=$4
    
    echo -e "${BLUE}📌 Test: $description${NC}"
    echo -e "   $method $endpoint"
    
    if [ -z "$data" ]; then
        curl -s -X $method "$API/$endpoint"
    else
        echo -e "   Data: $data"
        curl -s -X $method "$API/$endpoint" \
            -H "Content-Type: application/json" \
            -d "$data"
    fi
    
    echo ""
    echo "---"
    echo ""
}

# Test 1: Get all tags
test_endpoint "GET" "tags?user_id=$USER_ID" "" "Get all tags"

# Test 2: Create a tag
TAG_DATA='{
  "uuid": "test-tag-'$(date +%s)'",
  "id": '$(($RANDOM % 100))',
  "name": "Test Tag",
  "color": "#FF0000",
  "user_id": "'$USER_ID'"
}'

test_endpoint "POST" "tags" "$TAG_DATA" "Create a new tag"

# Test 3: Get all notes
test_endpoint "GET" "notes?user_id=$USER_ID&page=1&limit=10" "" "Get all notes"

# Test 4: Get all notes with search
test_endpoint "GET" "notes?user_id=$USER_ID&search=test" "" "Search notes"

# Test 5: Get a single note (replace with actual ID)
echo -e "${BLUE}📌 Note: To test GET single note, replace 'note-id' with actual ID${NC}"
echo "   GET /notes/note-id"
echo ""

# Test 6: Create a note
NOTE_DATA='{
  "uuid": "test-note-'$(date +%s)'",
  "title": "Test Note",
  "content": "This is a test note",
  "user_id": "'$USER_ID'",
  "tags": [],
  "date": "'$(date -u +%Y-%m-%dT%H:%M:%SZ)'",
  "icon": "📝",
  "pinned": false
}'

test_endpoint "POST" "notes" "$NOTE_DATA" "Create a new note"

echo -e "${GREEN}✅ Basic API tests completed!${NC}"
echo ""
echo "Additional endpoints to test manually:"
echo ""
echo "📝 PATCH /api/notes/[id]"
echo '   curl -X PATCH http://localhost:3000/api/notes/[id] \'
echo '     -H "Content-Type: application/json" \'
echo '     -d '"'"'{"title":"Updated","tags":[1,2]}'"'"''
echo ""
echo "🗑️  DELETE /api/notes/[id]"
echo "   curl -X DELETE http://localhost:3000/api/notes/[id]"
echo ""
echo "🏷️  PATCH /api/tags/[id]"
echo '   curl -X PATCH http://localhost:3000/api/tags/[id] \'
echo '     -H "Content-Type: application/json" \'
echo '     -d '"'"'{"name":"Updated","color":"#00FF00"}'"'"''
echo ""
echo "🗑️  DELETE /api/tags/[id]"
echo "   curl -X DELETE http://localhost:3000/api/tags/[id]"
echo ""

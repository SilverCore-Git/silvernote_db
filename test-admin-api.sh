#!/bin/bash

# SilverNote Admin API Testing Script
# Tests core endpoints for the moderation dashboard

echo "🧪 SilverNote Admin Dashboard - API Tests"
echo "=========================================="
echo ""

BASE_URL="http://localhost:3000"

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

test_endpoint() {
    local method=$1
    local endpoint=$2
    local data=$3
    local description=$4
    
    echo -e "${YELLOW}Testing:${NC} $description"
    echo "  Method: $method"
    echo "  Endpoint: $endpoint"
    
    if [ -z "$data" ]; then
        response=$(curl -s -X $method "$BASE_URL$endpoint" \
            -H "Content-Type: application/json")
    else
        response=$(curl -s -X $method "$BASE_URL$endpoint" \
            -H "Content-Type: application/json" \
            -d "$data")
    fi
    
    # Check if response contains success
    if echo "$response" | grep -q '"success":true'; then
        echo -e "${GREEN}✓ PASSED${NC}"
    else
        echo -e "${RED}✗ FAILED${NC}"
        echo "Response: $response"
    fi
    echo ""
}

# Test 1: Fetch notes
echo "1️⃣  Fetching notes..."
test_endpoint "GET" "/api/notes?page=1&limit=5" "" "Get notes list"

# Test 2: Health check
echo "2️⃣  Checking system health..."
test_endpoint "GET" "/api/health" "" "System health check"

# Test 3: Get statistics
echo "3️⃣  Fetching statistics..."
test_endpoint "GET" "/api/stats" "" "System statistics"

# Test 4: Create a test note
echo "4️⃣  Creating a test note..."
test_Note_CREATE=$(cat <<EOF
{
  "title": "Test Note for API",
  "content": "This is a test note created via API",
  "user_id": "admin-test-user"
}
EOF
)
test_endpoint "POST" "/api/notes" "$test_Note_CREATE" "Create new note"

# Test 5: Preview bulk delete
echo "5️⃣  Previewing bulk delete (dry-run)..."
test_endpoint "GET" "/api/notes/delete-batch?dry_run=true&user_id=admin-test-user" "" "Preview bulk delete"

echo ""
echo "=========================================="
echo -e "${GREEN}✅ Tests completed!${NC}"
echo ""
echo "📝 Next steps:"
echo "  1. Start the server: npm run dev"
echo "  2. Run this script: bash test-admin-api.sh"
echo "  3. Visit dashboard: http://localhost:3000/admin"

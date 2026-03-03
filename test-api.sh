#!/bin/bash

# Test Script for PrizeBond Backend API
# Run this to verify all endpoints are working

BASE_URL="http://localhost:3000"

echo "======================================"
echo "PrizeBond Backend API Test"
echo "======================================"
echo ""

# Test 1: Health Check
echo "🧪 Test 1: Health Check"
echo "URL: $BASE_URL/health"
curl -X GET "$BASE_URL/health" | jq '.'
echo ""
echo ""

# Test 2: Register User (Example)
echo "🧪 Test 2: Register User (Example)"
echo "URL: $BASE_URL/api/users/register"
echo "Note: This will fail if email already exists"
curl -X POST "$BASE_URL/api/users/register" \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "User",
    "mobileNo": "+923001234567",
    "email": "test@example.com",
    "pin": "123456",
    "address": "Test Address",
    "city": "Karachi",
    "userType": "user"
  }' | jq '.'
echo ""
echo ""

echo "======================================"
echo "To test Toggle Approval:"
echo "Run: curl -X POST $BASE_URL/api/users/YOUR_USER_ID/toggle-approval"
echo "======================================"
echo ""
echo "✅ All basic tests completed!"

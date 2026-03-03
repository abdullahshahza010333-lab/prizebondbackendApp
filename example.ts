/**
 * Example: How to use the User Registration Service
 *
 * This file demonstrates how to integrate the registration
 * service into your application.
 */

import { handleUserRegistration, handleAdminApproval } from "./src/index";

// ============================================
// Example 1: Register a Regular User
// ============================================
async function registerRegularUser() {
  try {
    const result = await handleUserRegistration(
      "John", // firstName
      "Doe", // lastName
      "+1234567890", // mobileNo
      "john@example.com", // email
      "securepin123", // pin (password)
      "123 Main Street", // address
      "New York", // city
      "user" // userType
    );

    if (result.success) {
      console.log("✅ User registered successfully!");
      console.log("User ID:", result.data?.uid);
      console.log("Email:", result.data?.email);
      console.log("Role:", result.data?.role);
    } else {
      console.error("❌ Registration failed:", result.message);
    }
  } catch (error) {
    console.error("Unexpected error:", error);
  }
}

// ============================================
// Example 2: Register an Admin User
// ============================================
async function registerAdminUser() {
  try {
    const result = await handleUserRegistration(
      "Jane", // firstName
      "Smith", // lastName
      "+0987654321", // mobileNo
      "jane@example.com", // email
      "adminpin456", // pin (password)
      "456 Admin Blvd", // address
      "Los Angeles", // city
      "admin" // userType
    );

    if (result.success) {
      console.log("✅ Admin user registered!");
      console.log("User ID:", result.data?.uid);
      console.log("Status: Pending Approval");
      console.log("Note: Admin approval email has been sent");
    } else {
      console.error("❌ Registration failed:", result.message);
    }
  } catch (error) {
    console.error("Unexpected error:", error);
  }
}

// ============================================
// Example 3: Approve an Admin User
// ============================================
async function approveAdmin(uid: string) {
  try {
    const result = await handleAdminApproval(uid);

    if (result.success) {
      console.log("✅ Admin user approved!");
      console.log("The user can now access admin features");
    } else {
      console.error("❌ Approval failed:", result.message);
    }
  } catch (error) {
    console.error("Unexpected error:", error);
  }
}

// ============================================
// Run Examples
// ============================================

// Uncomment the examples you want to run:

// registerRegularUser();
// registerAdminUser();
// approveAdmin('your-admin-uid-here');

console.log("Example usage file loaded.");
console.log(
  "Uncomment the functions above to test user registration and admin approval."
);

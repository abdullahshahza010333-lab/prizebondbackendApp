/**
 * Example Usage: User Approval Toggle API
 *
 * This demonstrates how to use the handleToggleUserApproval function
 */

import { handleToggleUserApproval } from "./src/index";

// ============================================================================
// USAGE EXAMPLES
// ============================================================================

/**
 * Example 1: Approve a user (toggle from unapproved to approved)
 * - Sends approval email to the user
 * - Enables user account in Firebase Auth
 * - Updates Firestore with approval status
 */
const approveUserExample = async () => {
  const userId = "USER_ID_HERE"; // Replace with actual Firebase user ID

  console.log("Approving user...");
  const result = await handleToggleUserApproval(userId);

  if (result.success) {
    console.log("✅ Success:", result.message);
    console.log("New approval status:", result.isApproved);
  } else {
    console.log("❌ Error:", result.message);
  }
};

/**
 * Example 2: Unapprove/Suspend a user (toggle from approved to unapproved)
 * - Revokes user access
 * - Disables user account in Firebase Auth
 * - Updates Firestore with suspension status
 */
const unapproveUserExample = async () => {
  const userId = "USER_ID_HERE"; // Replace with actual Firebase user ID

  console.log("Unapproving user...");
  const result = await handleToggleUserApproval(userId);

  if (result.success) {
    console.log("✅ Success:", result.message);
    console.log("New approval status:", result.isApproved);
  } else {
    console.log("❌ Error:", result.message);
  }
};

/**
 * Example 3: Integration with your frontend code
 *
 * Your frontend function would look like this:
 */
const handleApproveUserFromFrontend = async (
  userId: string,
  currentStatus: boolean
) => {
  try {
    // Call the backend API
    const response = await handleToggleUserApproval(userId);

    if (response.success) {
      // Update your local state
      // setUsers(users.map(user =>
      //   user.id === userId ? { ...user, isApproved: response.isApproved } : user
      // ));

      // Show success message
      console.log("Success:", response.message);
    } else {
      // Show error message
      console.error("Error:", response.message);
    }
  } catch (error) {
    console.error("Failed to update user status:", error);
  }
};

/**
 * Example 4: Using with Express.js or similar API framework
 *
 * If you're building a REST API, you could create an endpoint like this:
 */
const expressApiExample = `
// POST /api/users/:userId/toggle-approval
app.post('/api/users/:userId/toggle-approval', async (req, res) => {
  try {
    const { userId } = req.params;
    const result = await handleToggleUserApproval(userId);
    
    if (result.success) {
      res.status(200).json(result);
    } else {
      res.status(400).json(result);
    }
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error' 
    });
  }
});
`;

// ============================================================================
// RUNNING THE EXAMPLES
// ============================================================================

// To run an example, uncomment one of these lines:
// approveUserExample();
// unapproveUserExample();

console.log("User Approval Toggle API Examples Loaded!");
console.log("\nKey Features:");
console.log("✅ Automatically toggles between approved/unapproved status");
console.log("✅ Sends approval email when user is approved");
console.log("✅ Enables/disables Firebase Auth account");
console.log("✅ Updates Firestore with timestamps");
console.log("✅ Handles errors gracefully");
console.log("\nTo use: Import handleToggleUserApproval and pass the user ID");

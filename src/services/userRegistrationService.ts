import { auth, db } from "../config/firebase";
import {
  sendWelcomeEmail,
  sendAdminApprovalEmail,
  sendAccountApprovedEmail,
} from "./emailService";
import admin from "firebase-admin";

export type UserRole = "user" | "admin";

export interface UserRegistrationData {
  firstName: string;
  lastName: string;
  mobileNo: string;
  email: string;
  pin: string;
  address: string;
  city: string;
  role: UserRole;
  isApproved: boolean;
  registrationDate: string;
  uid?: string;
  createdAt?: any;
}

export interface RegistrationResult {
  uid: string;
  email: string;
  role: UserRole;
  isApproved: boolean;
}

/**
 * Register a new user with Firebase and send welcome email
 */
export const registerUser = async (
  firstName: string,
  lastName: string,
  mobileNo: string,
  email: string,
  pin: string,
  address: string,
  city: string,
  userType: UserRole
): Promise<RegistrationResult> => {
  try {
    // Create user in Firebase Auth
    const userRecord = await auth.createUser({
      email: email,
      password: pin, // Using PIN as password
      displayName: `${firstName} ${lastName}`,
      disabled: userType === "admin" ? false : false, // Admins start disabled until approved
    });

    const uid = userRecord.uid;

    // Prepare user data for Firestore
    const userData: UserRegistrationData = {
      firstName,
      lastName,
      mobileNo,
      email,
      pin,
      address,
      city,
      role: userType,
      isApproved: userType === "admin" ? false : true, // Admins need approval
      registrationDate: new Date().toISOString(),
    };

    // Store user data in Firestore
    await db
      .collection("users")
      .doc(uid)
      .set({
        ...userData,
        uid: uid,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
      });

    // Send appropriate email based on user type
    if (userType === "admin") {
      // Send pending approval email to admin users
      await sendAdminApprovalEmail(email, firstName);
      console.log(`Admin user registered: ${uid}. Approval email sent.`);
    } else {
      // Send welcome email to regular users
      await sendWelcomeEmail(email, firstName);
      console.log(`User registered: ${uid}. Welcome email sent.`);
    }

    return {
      uid,
      email,
      role: userType,
      isApproved: userType === "admin" ? false : true,
    };
  } catch (error: any) {
    console.error("Error registering user:", error);

    // Handle specific Firebase errors
    if (error.code === "auth/email-already-in-use") {
      throw new Error("Email already registered");
    } else if (error.code === "auth/invalid-email") {
      throw new Error("Invalid email address");
    } else if (error.code === "auth/weak-password") {
      throw new Error("Password should be at least 6 characters");
    }

    throw new Error(`Registration failed: ${error.message}`);
  }
};

/**
 * Approve an admin user
 */
export const approveAdminUser = async (uid: string): Promise<void> => {
  try {
    // Update user record in Firestore
    await db.collection("users").doc(uid).update({
      isApproved: true,
      approvedAt: new Date().toISOString(),
    });

    // Enable the user account in Firebase Auth
    await auth.updateUser(uid, {
      disabled: false,
    });

    // Get user data to send email
    const userDoc = await db.collection("users").doc(uid).get();
    if (userDoc.exists) {
      const userData = userDoc.data() as UserRegistrationData;
      await sendAccountApprovedEmail(userData.email, userData.firstName);
    }

    console.log(`Admin user approved: ${uid}`);
  } catch (error: any) {
    console.error("Error approving admin user:", error);
    throw new Error(`Approval failed: ${error.message}`);
  }
};

/**
 * Unapprove/suspend an admin user
 */
export const unapproveAdminUser = async (uid: string): Promise<void> => {
  try {
    // Update user record in Firestore
    await db.collection("users").doc(uid).update({
      isApproved: false,
      suspendedAt: new Date().toISOString(),
    });

    // Disable the user account in Firebase Auth
    await auth.updateUser(uid, {
      disabled: true,
    });

    console.log(`Admin user unapproved/suspended: ${uid}`);
  } catch (error: any) {
    console.error("Error unapproving admin user:", error);
    throw new Error(`Unapproval failed: ${error.message}`);
  }
};

/**
 * Toggle user approval status and send email notification
 */
export const toggleUserApproval = async (
  userId: string
): Promise<{
  success: boolean;
  message: string;
  isApproved: boolean;
}> => {
  try {
    // Get current user data
    const userDoc = await db.collection("users").doc(userId).get();
    if (!userDoc.exists) {
      throw new Error("User not found");
    }

    const userData = userDoc.data() as UserRegistrationData;
    const currentStatus = userData.isApproved;
    const newStatus = !currentStatus;

    // Toggle the approval status
    if (newStatus) {
      // Approve the user
      await approveAdminUser(userId);
    } else {
      // Unapprove/suspend the user
      await unapproveAdminUser(userId);
    }

    // Send appropriate email based on new status
    if (newStatus) {
      // User was approved - send approval email
      await sendAccountApprovedEmail(userData.email, userData.firstName);
    } else {
      // User was unapproved - you could create a separate email for this
      console.log(`User ${userData.email} has been unapproved/suspended`);
      // Optional: Create and send unapproval email here
    }

    return {
      success: true,
      message: newStatus
        ? `User approved successfully! Email sent to ${userData.email}`
        : `User unapproved successfully. Access revoked for ${userData.email}`,
      isApproved: newStatus,
    };
  } catch (error: any) {
    console.error("Error toggling user approval:", error);
    return {
      success: false,
      message: error.message,
      isApproved: false,
    };
  }
};

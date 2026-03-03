import dotenv from "dotenv";
import express, { Request, Response } from "express";
import cors from "cors";
import {
  registerUser,
  approveAdminUser,
  toggleUserApproval,
} from "./services/userRegistrationService";

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

console.log("PrizeBond Backend Service Starting...");
console.log("Environment:", process.env.NODE_ENV || "development");

// ============================================================================
// API ENDPOINTS
// ============================================================================

/**
 * POST /api/users/register
 * Register a new user
 */
app.post("/api/users/register", async (req: Request, res: Response) => {
  try {
    const {
      firstName,
      lastName,
      mobileNo,
      email,
      pin,
      address,
      city,
      userType,
    } = req.body;

    console.log(`Registering new ${userType} user: ${email}`);

    const result = await registerUser(
      firstName,
      lastName,
      mobileNo,
      email,
      pin,
      address,
      city,
      userType
    );

    console.log("Registration successful:", result);
    return res.status(201).json({
      success: true,
      message: `User registered successfully as ${userType}`,
      data: result,
    });
  } catch (error: any) {
    console.error("Registration failed:", error.message);
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

/**
 * POST /api/users/:userId/approve
 * Approve an admin user (one-way approval)
 */
app.post("/api/users/:userId/approve", async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    // Ensure userId is a string
    if (Array.isArray(userId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID format",
      });
    }

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required",
      });
    }

    console.log(`Approving admin user: ${userId}`);

    await approveAdminUser(userId);

    console.log("Admin approval successful");
    return res.status(200).json({
      success: true,
      message: "Admin user approved successfully",
    });
  } catch (error: any) {
    console.error("Approval failed:", error.message);
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

/**
 * POST /api/users/:userId/toggle-approval
 * Toggle user approval status (approve/unapprove) with email notification
 */
app.post(
  "/api/users/:userId/toggle-approval",
  async (req: Request, res: Response) => {
    try {
      const { userId } = req.params;

      // Ensure userId is a string
      if (Array.isArray(userId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid user ID format",
        });
      }

      if (!userId) {
        return res.status(400).json({
          success: false,
          message: "User ID is required",
        });
      }

      console.log(`Toggling approval status for user: ${userId}`);

      const result = await toggleUserApproval(userId);

      if (result.success) {
        console.log(result.message);
        return res.status(200).json(result);
      } else {
        console.error("Toggle approval failed:", result.message);
        return res.status(400).json(result);
      }
    } catch (error: any) {
      console.error("Toggle approval failed:", error.message);
      return res.status(500).json({
        success: false,
        message: error.message,
        isApproved: false,
      });
    }
  }
);

/**
 * GET /health
 * Health check endpoint
 */
app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "PrizeBond Backend is running!",
    timestamp: new Date().toISOString(),
  });
});

// ============================================================================
// START SERVER
// ============================================================================

app.listen(PORT, () => {
  console.log(`\n🚀 PrizeBond API Server is running!`);
  console.log(`📍 Server URL: http://localhost:${PORT}`);
  console.log(`\n📝 Available Endpoints:`);
  console.log(`   POST /api/users/register          - Register new user`);
  console.log(`   POST /api/users/:userId/approve   - Approve admin user`);
  console.log(
    `   POST /api/users/:userId/toggle-approval - Toggle approval status`
  );
  console.log(`   GET  /health                      - Health check\n`);
});

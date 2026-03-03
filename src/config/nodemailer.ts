import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

// Check if email configuration exists
const hasEmailConfig = !!(
  process.env.EMAIL_HOST &&
  process.env.EMAIL_USER &&
  process.env.EMAIL_PASSWORD
);

// Create Nodemailer transporter only if email config exists
export const transporter = hasEmailConfig
  ? nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: parseInt(process.env.EMAIL_PORT || "587"),
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    })
  : null;

// Verify transporter configuration only if it exists
if (hasEmailConfig && transporter) {
  transporter.verify((error: any) => {
    if (error) {
      console.error("Email transporter verification failed:", error);
    } else {
      console.log("Email server is ready to send messages");
    }
  });
} else {
  console.log("Email configuration not found - email sending will be skipped");
}

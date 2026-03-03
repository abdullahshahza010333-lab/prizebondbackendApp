import { transporter } from "../config/nodemailer";

export interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

/**
 * Send email using Nodemailer
 */
export const sendEmail = async (options: EmailOptions): Promise<void> => {
  // Skip email sending if transporter is not configured
  if (!transporter) {
    console.log("Email sending skipped - no email configuration found");
    return;
  }

  const mailOptions = {
    from: `"PrizeBond" <${process.env.EMAIL_USER}>`,
    to: options.to,
    subject: options.subject,
    html: options.html,
    text: options.text,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Email sent to ${options.to}`);
  } catch (error) {
    console.error("Error sending email:", error);
    throw new Error("Failed to send email");
  }
};

/**
 * Send welcome email to newly registered users
 */
export const sendWelcomeEmail = async (
  email: string,
  firstName: string
): Promise<void> => {
  const subject = "Welcome to PrizeBond!";
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .button { display: inline-block; background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin-top: 20px; }
          .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Welcome to PrizeBond! 🎉</h1>
          </div>
          <div class="content">
            <p>Dear ${firstName},</p>
            <p>Congratulations! Your account has been successfully created.</p>
            <p>You can now access all the features of PrizeBond and start managing your prize bonds efficiently.</p>
            <p>If you have any questions or need assistance, feel free to reach out to our support team.</p>
            <a href="#" class="button">Get Started</a>
            <div class="footer">
              <p>© 2026 PrizeBond. All rights reserved.</p>
              <p>This is an automated message, please do not reply.</p>
            </div>
          </div>
        </div>
      </body>
    </html>
  `;

  const text = `
    Dear ${firstName},

    Welcome to PrizeBond! Your account has been successfully created.

    You can now access all the features of PrizeBond and start managing your prize bonds efficiently.

    If you have any questions or need assistance, feel free to reach out to our support team.

    Best regards,
    The PrizeBond Team

    © 2026 PrizeBond. All rights reserved.
  `;

  await sendEmail({ to: email, subject, html, text });
};

/**
 * Send admin approval notification email
 */
export const sendAdminApprovalEmail = async (
  email: string,
  firstName: string
): Promise<void> => {
  const subject = "Account Pending Admin Approval";
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .info-box { background: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin: 20px 0; }
          .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Account Registration Received</h1>
          </div>
          <div class="content">
            <p>Dear ${firstName},</p>
            <p>Thank you for registering as an admin with PrizeBond.</p>
            <div class="info-box">
              <strong>Note:</strong> Your account is pending admin approval. You will receive another email once your account has been approved.
            </div>
            <p>We appreciate your patience and will process your request as soon as possible.</p>
            <div class="footer">
              <p>© 2026 PrizeBond. All rights reserved.</p>
              <p>This is an automated message, please do not reply.</p>
            </div>
          </div>
        </div>
      </body>
    </html>
  `;

  const text = `
    Dear ${firstName},

    Thank you for registering as an admin with PrizeBond.

    Your account is pending admin approval. You will receive another email once your account has been approved.

    We appreciate your patience and will process your request as soon as possible.

    Best regards,
    The PrizeBond Team

    © 2026 PrizeBond. All rights reserved.
  `;

  await sendEmail({ to: email, subject, html, text });
};

/**
 * Send account approval notification
 */
export const sendAccountApprovedEmail = async (
  email: string,
  firstName: string
): Promise<void> => {
  const subject = "Your Account Has Been Approved!";
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .success-badge { background: #d4edda; color: #155724; padding: 10px 20px; border-radius: 5px; display: inline-block; margin: 20px 0; }
          .button { display: inline-block; background: #11998e; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin-top: 20px; }
          .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Account Approved! ✅</h1>
          </div>
          <div class="content">
            <p>Dear ${firstName},</p>
            <div class="success-badge">
              <strong>Great News!</strong> Your admin account has been approved.
            </div>
            <p>You now have full access to all admin features and can start managing the PrizeBond platform.</p>
            <a href="#" class="button">Access Admin Dashboard</a>
            <div class="footer">
              <p>© 2026 PrizeBond. All rights reserved.</p>
              <p>This is an automated message, please do not reply.</p>
            </div>
          </div>
        </div>
      </body>
    </html>
  `;

  const text = `
    Dear ${firstName},

    Great News! Your admin account has been approved.

    You now have full access to all admin features and can start managing the PrizeBond platform.

    Best regards,
    The PrizeBond Team

    © 2026 PrizeBond. All rights reserved.
  `;

  await sendEmail({ to: email, subject, html, text });
};

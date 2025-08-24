// # external integrations (optional)
// services/emailService.js
// Placeholder service for sending emails (e.g., welcome email).
// Implementation can be swapped to nodemailer, SendGrid, etc.

module.exports = {
  sendWelcomeEmail: async (email, name) => {
    // Example: call external email API here.
    console.log(`(emailService) sendWelcomeEmail -> ${email} (${name})`);
    return true;
  }
};

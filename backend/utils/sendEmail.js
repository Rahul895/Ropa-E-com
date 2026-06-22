const nodemailer = require("nodemailer");

const sendEmail = async (to, subject, text) => {
    try {
        // Create a transporter using your email service provider's SMTP settings
        const transporter = nodemailer.createTransport({
            service: "Gmail", // e.g., Gmail, Outlook, etc.
            auth: {
                user: process.env.EMAIL_USER, // Your email address
                pass: process.env.EMAIL_PASS  // Your email password or app-specific password
            }
        });
        const mailOptions = {
            from: process.env.EMAIL_USER, // Sender address
            to, // Recipient address
            subject, // Email subject
            text // Email body
        };
        await transporter.sendMail(mailOptions);
    } catch (error) {
        console.error("Error sending email:", error);
    }
 };
  module.exports = sendEmail;
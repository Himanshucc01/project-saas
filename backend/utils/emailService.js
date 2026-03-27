const nodemailer = require("nodemailer");

// Create transporter (configure with your email service)
const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Email templates
const emailTemplates = {
  taskAssigned: (userName, taskTitle, projectName) => ({
    subject: `You have been assigned a task: ${taskTitle}`,
    html: `
      <h2>Task Assignment</h2>
      <p>Hi ${userName},</p>
      <p>You have been assigned to the task: <strong>${taskTitle}</strong></p>
      <p>Project: <strong>${projectName}</strong></p>
      <p>Please log in to your account to view more details.</p>
      <p>Best regards,<br>Project Management Team</p>
    `,
  }),

  teamInvited: (userName, teamName, senderName) => ({
    subject: `${senderName} invited you to join ${teamName}`,
    html: `
      <h2>Team Invitation</h2>
      <p>Hi ${userName},</p>
      <p><strong>${senderName}</strong> has invited you to join the team <strong>${teamName}</strong></p>
      <p>Accept the invitation to start collaborating with your team.</p>
      <p>Best regards,<br>Project Management Team</p>
    `,
  }),

  projectInvited: (userName, projectName, senderName) => ({
    subject: `${senderName} invited you to join ${projectName}`,
    html: `
      <h2>Project Invitation</h2>
      <p>Hi ${userName},</p>
      <p><strong>${senderName}</strong> has invited you to join the project <strong>${projectName}</strong></p>
      <p>Accept the invitation to start collaborating on this project.</p>
      <p>Best regards,<br>Project Management Team</p>
    `,
  }),

  commentMentioned: (userName, senderName, taskTitle, projectName) => ({
    subject: `${senderName} mentioned you in a comment`,
    html: `
      <h2>You Have Been Mentioned</h2>
      <p>Hi ${userName},</p>
      <p><strong>${senderName}</strong> mentioned you in a comment on task <strong>${taskTitle}</strong></p>
      <p>Project: <strong>${projectName}</strong></p>
      <p>Log in to view the comment and respond.</p>
      <p>Best regards,<br>Project Management Team</p>
    `,
  }),

  memberAdded: (userName, addedUserName, teamName, senderName) => ({
    subject: `${addedUserName} has joined ${teamName}`,
    html: `
      <h2>New Team Member</h2>
      <p>Hi ${userName},</p>
      <p><strong>${addedUserName}</strong> has joined your team <strong>${teamName}</strong> (added by ${senderName})</p>
      <p>Welcome them and start collaborating!</p>
      <p>Best regards,<br>Project Management Team</p>
    `,
  }),

  dailyDigest: (userName, tasks, projects) => ({
    subject: "Your Daily Project Digest",
    html: `
      <h2>Daily Digest</h2>
      <p>Hi ${userName},</p>
      <h3>Your Tasks (${tasks.length})</h3>
      <ul>
        ${tasks.map((t) => `<li>${t.title} - ${t.project}</li>`).join("")}
      </ul>
      <h3>Your Projects (${projects.length})</h3>
      <ul>
        ${projects.map((p) => `<li>${p.name} - ${p.taskCount} tasks</li>`).join("")}
      </ul>
      <p>Log in to manage your tasks and projects.</p>
      <p>Best regards,<br>Project Management Team</p>
    `,
  }),
};

// Send email function
const sendEmail = async (to, templateName, templateData) => {
  try {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.log(
        "[v0] Email service not configured. Skipping email for:",
        to
      );
      return;
    }

    const template = emailTemplates[templateName];
    if (!template) {
      console.error("Email template not found:", templateName);
      return;
    }

    const { subject, html } = template(...templateData);

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to,
      subject,
      html,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent:", info.response);
    return info;
  } catch (error) {
    console.error("Email sending error:", error);
    // Don't throw - allow app to continue even if email fails
  }
};

// Batch email sending
const sendBatchEmails = async (recipients, templateName, templateData) => {
  try {
    const promises = recipients.map((email) =>
      sendEmail(email, templateName, templateData)
    );
    await Promise.allSettled(promises);
  } catch (error) {
    console.error("Batch email error:", error);
  }
};

module.exports = {
  sendEmail,
  sendBatchEmails,
};

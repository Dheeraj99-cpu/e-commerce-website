
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.ethereal.email",
  port: 587,
  auth: {
    user: "sandy.kunde6@ethereal.email",
    pass: "37n16SFgJW3SMmgfmT",
  },
});

async function sendMail(to, subject, text) {
  await transporter.sendMail({
    from: "sandy.kunde6@ethereal.email", // ✅ fixed
    to,
    subject,
    text,
  });
}

module.exports = sendMail;

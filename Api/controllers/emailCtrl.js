const nodeMailer = require("nodemailer");
const asyncHandler = require("express-async-handler");

const sendEmail = asyncHandler(async (data) => {
  console.log(process.env.MAIL_ID, process.env.MAIL_PASS);

  let transporter = nodeMailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.MAIL_ID, // Your Gmail address
      pass: process.env.MAIL_PASS, // Your app password
    }
  });

  let info = await transporter.sendMail({
    from: '"Tanveer Ul Hassan" <your-email@gmail.com>', // replace with your name and email
    to: data.to,
    subject: data.subject,
    text: data.text,
    html: data.html,
  });

  console.log("Message sent: %s", info.messageId);
  console.log("Preview URL: %s", nodeMailer.getTestMessageUrl(info));
});

module.exports = sendEmail;




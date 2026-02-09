// const nodemailer = require("nodemailer");

// const transporter = nodemailer.createTransport({
//   service: "gmail", 
//   auth: {
//     user: process.env.MAIL_USER,
//     pass: process.env.MAIL_PASS,
//   },
// });

// module.exports = async function sendMail({
//   to,
//   subject,
//   text,
//   attachmentUrl,
// }) {

//   return transporter.sendMail({
//     from: `"Event Manager" <${process.env.MAIL_USER}>`,
//     to,
//     subject,
//     text,
//     attachments: attachmentUrl
//       ? [
//           {
//             filename: "qr-code.png",
//             content: attachmentUrl.split("base64,")[1],
//             encoding: "base64",
//           },
//         ]
//       : [],
//   });
// };


const { Resend } = require('resend');

const resend = new Resend(process.env.RESEND_API_KEY);

module.exports = async function sendMail({ to, subject, text, attachmentUrl }) {
  return resend.emails.send({
    from: process.env.FROM_EMAIL,
    to,
    subject,
    text,
    attachments: attachmentUrl
    // attachments: attachmentUrl
      ? [
          {
            filename: 'qr-code.png',
            path: attachmentUrl,
          },
        ]
      : [],
  });
};


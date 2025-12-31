// import nodemailer from "nodemailer";
import { Resend } from "resend";

// const sendEmail = async (to, subject, body) => {
//   try {
//     const transporter = nodemailer.createTransport({
//       host: "smtp.gmail.com",
//       port: 465,
//       secure: true,
//       auth: {
//         user: process.env.EMAIL,
//         pass: process.env.EMAIL_PASS,
//       },
//     });

//     await transporter.sendMail({
//       from: process.env.EMAIL,
//       to,
//       subject,
//       html: body,
//     });
//     console.log("Verification email has been sent");
//     return true;
//   } catch (error) {
//     console.log("Error while sending email:", error.message);
//     return false;
//   }
// };

const sendEmail = async (to, subject, body) => {
  try {
    const resend = new Resend(process.env.EMAIL_PASS);

    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL,
      to,
      subject,
      html: body,
    });
    if (error) throw new Error(error.message);
    console.log("Verification email has been sent");
    return true;
  } catch (error) {
    console.log("Error while sending email:", error.message);
    return false;
  }
};

export default sendEmail;

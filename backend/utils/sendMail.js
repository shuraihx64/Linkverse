import nodemailer from "nodemailer";

const sendEmail = async (to, subject, body) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "solouser005@gmail.com",
        pass: "jpgmmvnqlnmnnnch",
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL,
      to: to,
      subject: subject,
      html: body,
    });

    console.log("Verification email has been sent");
  } catch (error) {
    console.log("Error while sending email:", error.message);
  }
};

export default sendEmail;

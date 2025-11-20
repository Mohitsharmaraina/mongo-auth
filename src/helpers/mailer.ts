import nodemailer from "nodemailer";
import User from "@/models/userModel";
import bcrypt from "bcryptjs";

export const sendEmail = async ({ email, emailType, userId }: any) => {
  try {
    // create a hashed token
    const hashedToken = await bcrypt.hash(userId.toString(), 10);

    if (emailType === "VERIFY") {
      await User.findByIdAndUpdate(userId, {
        verifyTOken: hashedToken,
        verifyTokenExpiry: Date.now() + 3600000, //should be verified in 1 day
      });
    } else if (emailType === "RESET") {
      await User.findByIdAndUpdate(userId, {
        forgotPasswordTOken: hashedToken,
        forgotPasswordTokenExpiry: Date.now() + 3600000, //should be reset in 1 day
      });
    }
    // setting transporter

    var transport = nodemailer.createTransport({
      host: "sandbox.smtp.mailtrap.io",
      port: 2525,
      auth: {
        user: process.env.USER,
        pass: process.env.PASSWORD,
      },
    });

    // details

    const mailOptions = {
      from: "mohitraina123@gmail.com",
      to: email,
      subject:
        emailType === "VERIFY" ? "Verify your email" : "Reset your password",
      html: `<p>Click <a href = "${
        process.env.DOMAIN
      }/verifyemail?token=${hashedToken}"> here </a> to ${
        emailType === "VERIFY" ? "Verify your email" : "Reset your password"
      } </p>`,
    };

    const mailResponse = await transport.sendMail(mailOptions);
    console.log("mailresponse recieved", mailResponse);
    return mailResponse;
  } catch (error: any) {
    console.error("couldn't send email", error.message);
  }
};

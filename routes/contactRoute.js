import express from "express";
import nodemailer from "nodemailer";

const router = express.Router();

router.post("/send-contact", async (req, res) => {
  const { fullName, email, phoneNumber, company, subject, message } = req.body;

  try {
    // Gmail transport
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "dhavalmotavar@gmail.com",   // sender email
        pass: "vdkwhddxpnfwgkfh",           // Gmail App Password
      },
    });

    const mailOptions = {
      from: email,
      to: "dhavalmotavar@gmail.com",             // Receiver
      subject: `New Contact Form Request: ${subject}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phoneNumber}</p>
        <p><strong>Company:</strong> ${company}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong> ${message}</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.json({ success: true, message: "Email sent successfully!" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Failed to send email" });
  }
});

export default router;

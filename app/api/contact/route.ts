
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const {
      name,
      email,
      enquiry_type,
      service,
      message,
    } = data;

    if (!name || !email || !enquiry_type || !service || !message) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

    await transporter.sendMail({
  from: process.env.SMTP_USER,
  to: process.env.SMTP_USER,
  replyTo: email,
  subject: `New Enquiry: ${service}`,
  text: `
Name: ${name}
Email: ${email}
Enquiry Type: ${enquiry_type}
Service: ${service}
Message: ${message}
  `,
});

    return NextResponse.json({
      success: true,
      message: "Email sent successfully!",
    });

  } catch (error) {
    console.error("Email error:", error);

    return NextResponse.json(
      { error: "Failed to send email." },
      { status: 500 }
    );
  }
}
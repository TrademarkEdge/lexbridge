import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const name = formData.get("name");
    const email = formData.get("email");
    const enquiry_type = formData.get("enquiry_type");
    const service = formData.get("service");
    const message = formData.get("message");
    const attachment = formData.get("attachment");

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof enquiry_type !== "string" ||
      typeof service !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !enquiry_type.trim() ||
      !service.trim() ||
      !message.trim()
    ) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    const allowedTypes: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "application/pdf": "pdf",
  "application/msword": "doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
};

    const attachments = [];

    if (attachment instanceof File && attachment.size > 0) {
      if (!allowedTypes[attachment.type]) {
        return NextResponse.json(
          { error: "Only JPG, PNG and WEBP images are allowed." },
          { status: 400 }
        );
      }

      // Maximum 5 MB
      if (attachment.size > 2 * 1024 * 1024) {
        return NextResponse.json(
          { error: "Image size must be less than 5 MB." },
          { status: 400 }
        );
      }

      const buffer = Buffer.from(
        await attachment.arrayBuffer()
      );

      attachments.push({
        filename: `attachment.${allowedTypes[attachment.type]}`,
        content: buffer,
        contentType: attachment.type,
      });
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

Message:
${message}
      `,

      attachments,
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
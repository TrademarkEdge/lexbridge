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
    const attachmentsData = formData.get("attachments");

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

    let attachments: { name: string; url: string }[] = [];

    try {
      attachments = JSON.parse(
        typeof attachmentsData === "string" ? attachmentsData : "[]"
      );
    } catch {
      return NextResponse.json(
        { error: "Invalid attachment data." },
        { status: 400 }
      );
    }

    if (!Array.isArray(attachments) || attachments.length > 20) {
      return NextResponse.json(
        { error: "Invalid attachments." },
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

    const fileLinks = attachments
      .map(
        (file, index) =>
          `File ${index + 1}: ${file.name}\n${file.url}`
      )
      .join("\n\n");

    const htmlFiles = attachments
      .map(
        (file, index) => `
          <p>
            <strong>File ${index + 1}:</strong>
            <a href="${file.url}" target="_blank">
              ${file.name}
            </a>
          </p>
        `
      )
      .join("");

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

Uploaded Documents:

${fileLinks}
      `,

      html: `
        <h2>New Contact Enquiry</h2>

        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Enquiry Type:</strong> ${enquiry_type}</p>
        <p><strong>Service:</strong> ${service}</p>

        <h3>Message</h3>
        <p>${message.replace(/\n/g, "<br>")}</p>

        <h3>Uploaded Documents</h3>
        ${htmlFiles || "<p>No documents uploaded.</p>"}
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
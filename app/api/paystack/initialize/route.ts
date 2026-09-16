import { NextResponse } from "next/server";
import crypto from "crypto";
import { findService, priceToSubunit } from "@/lib/paystack";

export async function POST(req: Request) {
  try {
    const { serviceId, email } = await req.json();

    // Validate input
    if (
      !serviceId ||
      typeof serviceId !== "string" ||
      !email ||
      typeof email !== "string" ||
      !/^\S+@\S+\.\S+$/.test(email)
    ) {
      return NextResponse.json(
        { error: "Valid email required" },
        { status: 400 }
      );
    }

    // Find service
    const found = findService(serviceId);

    if (!found) {
      return NextResponse.json(
        { error: "Service not found" },
        { status: 404 }
      );
    }

    // Get price from server-side data
    const amount = priceToSubunit(found.price);

    if (!amount) {
      return NextResponse.json(
        {
          error:
            "This service needs a custom quote. Please contact us.",
        },
        { status: 400 }
      );
    }

    const secretKey = process.env.PAYSTACK_SECRET_KEY;

    if (!secretKey) {
      return NextResponse.json(
        { error: "Paystack configuration missing" },
        { status: 500 }
      );
    }

    const reference = `svc_${Date.now()}_${crypto
      .randomBytes(4)
      .toString("hex")}`;

    const baseUrl =
      process.env.NEXT_PUBLIC_APP_URL ||
      new URL(req.url).origin;

    // Initialize Paystack transaction
    const res = await fetch(
      "https://api.paystack.co/transaction/initialize",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${secretKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          amount,
          currency: process.env.PAYSTACK_CURRENCY || "USD",
          reference,
          callback_url: `${baseUrl}/payment/callback`,
          metadata: {
            serviceId: found.slug,
            serviceName: found.title,
          },
        }),
      }
    );

    const data = await res.json();

    if (!res.ok || !data.status) {
      return NextResponse.json(
        {
          error:
            data.message || "Paystack initialization failed",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      authorization_url: data.data.authorization_url,
      reference: data.data.reference,
    });
  } catch (error) {
    console.error("Paystack initialization error:", error);

    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}
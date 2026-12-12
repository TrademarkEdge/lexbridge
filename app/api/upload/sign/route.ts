// import { NextResponse } from "next/server";
// import cloudinary from "@/lib/cloudinary";
// import { randomUUID } from "crypto";

// export const runtime = "nodejs";

// export async function POST() {
//   try {
//     const timestamp = Math.floor(Date.now() / 1000);

//     const folder = "lexbridge/uploads";
//     const publicId = randomUUID();

//     const params = {
//       timestamp,
//       folder,
//       public_id: publicId,
//     };

//     const signature = cloudinary.utils.api_sign_request(
//       params,
//       process.env.CLOUDINARY_API_SECRET!
//     );

//     return NextResponse.json({
//       cloudName: process.env.CLOUDINARY_CLOUD_NAME,
//       apiKey: process.env.CLOUDINARY_API_KEY,
//       timestamp,
//       signature,
//       folder,
//       publicId,
//     });
//   } catch (error) {
//     console.error("Signature error:", error);

//     return NextResponse.json(
//       { error: "Unable to generate upload signature." },
//       { status: 500 }
//     );
//   }
// }

import { NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";
import { randomUUID } from "crypto";

export const runtime = "nodejs";

const ALLOWED_EXTENSIONS = ["jpg", "jpeg", "png", "webp", "pdf", "doc", "docx"];

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));

    const ext = String(body?.ext ?? "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");

    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      return NextResponse.json(
        { error: "Unsupported file type." },
        { status: 400 }
      );
    }

    const timestamp = Math.floor(Date.now() / 1000);
    const folder = "lexbridge/uploads";

    // extension public_id ka hissa hai, is liye URL mein .pdf/.docx/.jpg aayega
    const publicId = `${randomUUID()}.${ext}`;

    const params = {
      timestamp,
      folder,
      public_id: publicId,
    };

    const signature = cloudinary.utils.api_sign_request(
      params,
      process.env.CLOUDINARY_API_SECRET!
    );

    return NextResponse.json({
      cloudName: process.env.CLOUDINARY_CLOUD_NAME,
      apiKey: process.env.CLOUDINARY_API_KEY,
      timestamp,
      signature,
      folder,
      publicId,
    });
  } catch (error) {
    console.error("Signature error:", error);

    return NextResponse.json(
      { error: "Unable to generate upload signature." },
      { status: 500 }
    );
  }
}
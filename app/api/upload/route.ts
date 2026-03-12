import { NextResponse } from "next/server";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { auth } from "@/auth";

export async function POST(req: Request) {
    const session = await auth();
    if (!session) return new NextResponse("Unauthorized", { status: 401 });

    try {
        const formData = await req.formData();
        const file = formData.get("file") as File;

        if (!file) {
            return new NextResponse("No file uploaded", { status: 400 });
        }

        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        const imageUrl = await uploadToCloudinary(buffer, "mathsy_questions");

        return NextResponse.json({ url: imageUrl });
    } catch (error: any) {
        console.error("Upload error:", error);
        return new NextResponse("Upload failed", { status: 500 });
    }
}

import { db } from "@/lib/db";
import { NextResponse } from "next/server";
import { auth } from "@/auth";

export async function GET() {
    const chapters = await db.chapter.findMany({
        include: { _count: { select: { topics: true } } },
        orderBy: { order: "asc" },
    });
    return NextResponse.json(chapters);
}

export async function POST(req: Request) {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
        return new NextResponse("Unauthorized", { status: 401 });
    }

    try {
        const { name, description, order } = await req.json();
        if (!name) return new NextResponse("Name is required", { status: 400 });

        const chapter = await db.chapter.create({
            data: { name, description, order: order || 0 },
        });

        return NextResponse.json(chapter);
    } catch (error: any) {
        return new NextResponse("Internal Error", { status: 500 });
    }
}

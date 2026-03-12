import { db } from "@/lib/db";
import { NextResponse } from "next/server";
import { auth } from "@/auth";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const chapterId = searchParams.get("chapterId");

    const topics = await db.topic.findMany({
        where: chapterId ? { chapterId } : {},
        include: { chapter: true, _count: { select: { questions: true } } },
        orderBy: { order: "asc" },
    });
    return NextResponse.json(topics);
}

export async function POST(req: Request) {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
        return new NextResponse("Unauthorized", { status: 401 });
    }

    try {
        const { name, chapterId, order } = await req.json();
        if (!name || !chapterId) return new NextResponse("Missing fields", { status: 400 });

        const topic = await db.topic.create({
            data: { name, chapterId, order: order || 0 },
        });

        return NextResponse.json(topic);
    } catch (error: any) {
        return new NextResponse("Internal Error", { status: 500 });
    }
}

import { db } from "@/lib/db";
import { NextResponse } from "next/server";
import { auth } from "@/auth";

export async function GET(req: Request) {
    const session = await auth();
    if (!session) return new NextResponse("Unauthorized", { status: 401 });

    const { searchParams } = new URL(req.url);
    let studentId = searchParams.get("studentId");

    if (studentId === "self") {
        const student = await db.student.findUnique({ where: { userId: session.user.id } });
        studentId = student?.id || null;
    }

    if (!studentId) return new NextResponse("studentId is required", { status: 400 });

    // Fetch all chapters and topics to build the checklist
    const chapters = await db.chapter.findMany({
        include: {
            topics: {
                include: {
                    studentTopics: {
                        where: { studentId }
                    }
                },
                orderBy: { order: "asc" }
            }
        },
        orderBy: { order: "asc" }
    });

    return NextResponse.json(chapters);
}

export async function PATCH(req: Request) {
    const session = await auth();
    if (!session || session.user.role !== "TUTOR") {
        return new NextResponse("Unauthorized", { status: 401 });
    }

    try {
        const { studentId, topicId, completed } = await req.json();

        if (!studentId || !topicId) {
            return new NextResponse("Missing fields", { status: 400 });
        }

        const st = await db.studentTopic.upsert({
            where: {
                studentId_topicId: { studentId, topicId }
            },
            update: {
                completedByTutor: completed,
                completedAt: completed ? new Date() : null
            },
            create: {
                studentId,
                topicId,
                completedByTutor: completed,
                completedAt: completed ? new Date() : null
            }
        });

        return NextResponse.json(st);
    } catch (error: any) {
        console.error("Update topic error:", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

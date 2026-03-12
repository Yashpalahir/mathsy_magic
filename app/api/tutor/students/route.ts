import { db } from "@/lib/db";
import { NextResponse } from "next/server";
import { auth } from "@/auth";

export async function GET() {
    const session = await auth();
    if (!session || session.user.role !== "TUTOR") {
        return new NextResponse("Unauthorized", { status: 401 });
    }

    const tutorId = (await db.tutor.findUnique({ where: { userId: session.user.id } }))?.id;
    if (!tutorId) return new NextResponse("Tutor not found", { status: 404 });

    const students = await db.student.findMany({
        where: { tutorId },
        include: {
            user: { select: { id: true, name: true, email: true } },
            _count: { select: { attempts: true } }
        },
        orderBy: { enrolledAt: "desc" },
    });

    return NextResponse.json(students);
}

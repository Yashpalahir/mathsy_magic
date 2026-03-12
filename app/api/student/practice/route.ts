import { db } from "@/lib/db";
import { getNextQuestion } from "@/lib/questionEngine";
import { NextResponse } from "next/server";
import { auth } from "@/auth";

export async function GET() {
    const session = await auth();
    if (!session || session.user.role !== "STUDENT") {
        return new NextResponse("Unauthorized", { status: 401 });
    }

    const student = await db.student.findUnique({
        where: { userId: session.user.id },
    });

    if (!student) return new NextResponse("Student not found", { status: 404 });

    // Get recent question IDs to avoid repetition
    const recentAttempts = await db.attempt.findMany({
        where: { studentId: student.id },
        take: 10,
        orderBy: { timestamp: "desc" },
        select: { questionId: true }
    });

    const recentQuestionIds = recentAttempts.map((a: any) => a.questionId);

    const question = await getNextQuestion({
        studentId: student.id,
        recentQuestionIds,
    });

    if (!question) {
        return NextResponse.json({ error: "No questions available for your completed topics." }, { status: 404 });
    }

    return NextResponse.json(question);
}

import { db } from "@/lib/db";
import { NextResponse } from "next/server";
import { auth } from "@/auth";

export async function POST(req: Request) {
    const session = await auth();
    if (!session || session.user.role !== "STUDENT") {
        return new NextResponse("Unauthorized", { status: 401 });
    }

    try {
        const { questionId, selectedAnswer } = await req.json();

        const student = await db.student.findUnique({
            where: { userId: session.user.id },
        });

        if (!student || !questionId) {
            return new NextResponse("Missing data", { status: 400 });
        }

        const question = await db.question.findUnique({
            where: { id: questionId }
        });

        if (!question) return new NextResponse("Question not found", { status: 404 });

        const isCorrect = question.correctAnswer === selectedAnswer;

        const attempt = await db.attempt.create({
            data: {
                studentId: student.id,
                questionId,
                selectedAnswer,
                isCorrect,
            }
        });

        return NextResponse.json({
            attempt,
            correctAnswer: question.correctAnswer,
            solutionText: question.solutionText,
            solutionImage: question.solutionImage
        });
    } catch (error: any) {
        console.error("Attempt submission error:", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

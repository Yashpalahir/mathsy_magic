import { db } from "@/lib/db";
import { NextResponse } from "next/server";
import { auth } from "@/auth";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const topicId = searchParams.get("topicId");
    const difficulty = searchParams.get("difficulty");

    const questions = await db.question.findMany({
        where: {
            AND: [
                topicId ? { topicId } : {},
                difficulty ? { difficulty: difficulty as any } : {},
            ],
        },
        include: { topic: { include: { chapter: true } } },
        orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(questions);
}

export async function POST(req: Request) {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
        return new NextResponse("Unauthorized", { status: 401 });
    }

    try {
        const body = await req.json();
        const {
            topicId, difficulty, importance,
            questionText, questionImage,
            solutionText, solutionImage,
            options, correctAnswer
        } = body;

        if (!topicId || !questionText || !options || !correctAnswer) {
            return new NextResponse("Missing required fields", { status: 400 });
        }

        const question = await db.question.create({
            data: {
                topicId,
                difficulty,
                importance,
                questionText,
                questionImage,
                solutionText,
                solutionImage,
                options,
                correctAnswer,
            },
        });

        return NextResponse.json(question);
    } catch (error: any) {
        console.error("Question creation error:", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

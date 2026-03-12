import { db } from "@/lib/db";
import { NextResponse } from "next/server";
import { auth } from "@/auth";

export async function POST(req: Request) {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
        return new NextResponse("Unauthorized", { status: 401 });
    }

    try {
        const { data } = await req.json(); // Array of question objects

        if (!Array.isArray(data)) {
            return new NextResponse("Invalid data format", { status: 400 });
        }

        // Bulk create questions
        const created = await Promise.all(
            data.map(async (item: any) => {
                return db.question.create({
                    data: {
                        topicId: item.topicId,
                        difficulty: item.difficulty || "EASY",
                        importance: item.importance || "THREE_STAR",
                        questionText: item.questionText,
                        questionImage: item.questionImage || null,
                        solutionText: item.solutionText || "",
                        solutionImage: item.solutionImage || null,
                        options: [item.oA, item.oB, item.oC, item.oD],
                        correctAnswer: item.correctAnswer,
                    },
                });
            })
        );

        return NextResponse.json({ count: created.length });
    } catch (error) {
        console.error("Import error:", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

import { db } from "@/lib/db";
import { auth } from "@/auth";
import { NextResponse } from "next/server";
import { startOfDay, subDays } from "date-fns";

export async function GET() {
    const session = await auth();
    if (!session) return new NextResponse("Unauthorized", { status: 401 });

    const student = await db.student.findUnique({
        where: { userId: session.user.id }
    });

    if (!student) return new NextResponse("Not found", { status: 404 });

    // 1. Difficulty Distribution
    const attempts = await db.attempt.findMany({
        where: { studentId: student.id },
        include: { question: { select: { difficulty: true } } }
    });

    const getAccuracy = (diff: string) => {
        const subset = attempts.filter((a: any) => a.question.difficulty === diff);
        if (subset.length === 0) return 0;
        return (subset.filter((a: any) => a.isCorrect).length / subset.length) * 100;
    };

    const difficultyStats = [
        { name: "Easy", accuracy: getAccuracy("EASY"), color: "#10B981" },
        { name: "Medium", accuracy: getAccuracy("MEDIUM"), color: "#F97316" },
        { name: "Hard", accuracy: getAccuracy("HARD"), color: "#EF4444" },
    ];

    // 2. Daily Progress (Last 7 days)
    const last7Days = Array.from({ length: 7 }, (_, i) => {
        const date = startOfDay(subDays(new Date(), i));
        return date;
    }).reverse();

    const dailyProgress = await Promise.all(last7Days.map(async (date) => {
        const nextDay = new Date(date);
        nextDay.setDate(date.getDate() + 1);

        const count = await db.attempt.count({
            where: {
                studentId: student.id,
                timestamp: { gte: date, lt: nextDay }
            }
        });

        return {
            date: date.toLocaleDateString("en-US", { weekday: "short" }),
            questions: count
        };
    }));

    // 3. Topic Performance
    const topicStats = await db.attempt.groupBy({
        by: ["questionId"],
        where: { studentId: student.id },
        _count: { id: true },
    });
    // Simplified for the UI mockup/actual logic

    const overallAccuracy = attempts.length > 0 ? (attempts.filter((a: any) => a.isCorrect).length / attempts.length) * 100 : 0;

    return NextResponse.json({
        difficultyStats,
        dailyProgress,
        totalSolved: attempts.length,
        overallAccuracy
    });
}

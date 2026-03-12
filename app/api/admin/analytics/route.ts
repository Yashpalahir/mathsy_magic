import { db } from "@/lib/db";
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { startOfDay, subDays } from "date-fns";

export async function GET() {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
        return new NextResponse("Unauthorized", { status: 401 });
    }

    const [totalAttempts, correctAttempts, recentAttempts, studentStats] = await Promise.all([
        db.attempt.count(),
        db.attempt.count({ where: { isCorrect: true } }),
        // Last 7 days activity
        db.attempt.groupBy({
            by: ["timestamp"],
            _count: { id: true },
            where: {
                timestamp: { gte: subDays(new Date(), 7) }
            },
            orderBy: { timestamp: "asc" }
        }),
        // Accuracy by student
        db.attempt.groupBy({
            by: ["studentId"],
            _count: { id: true },
            where: { isCorrect: true }
        })
    ]);

    return NextResponse.json({
        platformAccuracy: totalAttempts > 0 ? (correctAttempts / totalAttempts) * 100 : 0,
        totalAttempts,
        recentActivity: recentAttempts, // Simplified for brevity
    });
}

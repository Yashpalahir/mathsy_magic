import { db } from "@/lib/db";
import { getImportanceWeight, weightedRandom } from "@/lib/utils";
import type { Difficulty } from ".prisma/client";

interface NextQuestionParams {
    studentId: string;
    recentQuestionIds?: string[];
}

export async function getNextQuestion({ studentId, recentQuestionIds = [] }: NextQuestionParams) {
    // 1. Get completed topic IDs for this student
    const completedTopics = await db.studentTopic.findMany({
        where: { studentId, completedByTutor: true },
        select: { topicId: true },
    });

    if (completedTopics.length === 0) return null;

    const topicIds = completedTopics.map((t) => t.topicId);

    // 2. Calculate accuracy stats to determine difficulty level
    const attempts = await db.attempt.findMany({
        where: { studentId },
        include: { question: { select: { difficulty: true } } },
        orderBy: { timestamp: "desc" },
        take: 50,
    });

    const calcAccuracy = (diff: Difficulty) => {
        const filtered = attempts.filter((a) => a.question.difficulty === diff);
        if (filtered.length < 3) return 0; // default to showing easy first
        const correct = filtered.filter((a) => a.isCorrect).length;
        return (correct / filtered.length) * 100;
    };

    const easyAcc = calcAccuracy("EASY");
    const medAcc = calcAccuracy("MEDIUM");

    // Difficulty progression: easy < 70% → easy; medium < 80% → medium; else hard
    let targetDifficulty: Difficulty = "EASY";
    if (easyAcc >= 70) targetDifficulty = "MEDIUM";
    if (easyAcc >= 70 && medAcc >= 80) targetDifficulty = "HARD";

    // 3. Get candidate questions excluding recent ones
    const candidates = await db.question.findMany({
        where: {
            topicId: { in: topicIds },
            difficulty: targetDifficulty,
            id: { notIn: recentQuestionIds },
        },
        include: { topic: { include: { chapter: true } } },
    });

    if (candidates.length === 0) {
        // Fallback: try any difficulty
        const fallback = await db.question.findMany({
            where: {
                topicId: { in: topicIds },
                id: { notIn: recentQuestionIds },
            },
            include: { topic: { include: { chapter: true } } },
            take: 20,
        });
        if (fallback.length === 0) return null;
        const weights = fallback.map((q) => getImportanceWeight(q.importance));
        return weightedRandom(fallback, weights);
    }

    // 4. Weighted random selection by importance
    const weights = candidates.map((q) => getImportanceWeight(q.importance));
    return weightedRandom(candidates, weights);
}

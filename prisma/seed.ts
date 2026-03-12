import "dotenv/config";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, Role, Difficulty, Importance } from "@prisma/client";
import bcrypt from "bcryptjs";

const connectionString = process.env.DIRECT_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool as any);
const prisma = new PrismaClient({ adapter: adapter as any });

async function main() {
    const hashedPassword = await bcrypt.hash("password123", 10);
    const adminPassword = await bcrypt.hash("admin123", 10);
    const tutorPassword = await bcrypt.hash("tutor123", 10);
    const studentPassword = await bcrypt.hash("student123", 10);

    // 1. Create Users
    console.log("Creating users...");
    const admin = await prisma.user.upsert({
        where: { email: "admin@mathsy.com" },
        update: {},
        create: {
            email: "admin@mathsy.com",
            name: "Admin User",
            password: adminPassword,
            role: Role.ADMIN,
        },
    });

    const tutor = await prisma.user.upsert({
        where: { email: "tutor@mathsy.com" },
        update: {},
        create: {
            email: "tutor@mathsy.com",
            name: "Dr. Rajesh Tutor",
            password: tutorPassword,
            role: Role.TUTOR,
            tutor: { create: { bio: "Passionate about high school mathematics and calculus." } },
        },
        include: { tutor: true },
    });

    const student = await prisma.user.upsert({
        where: { email: "student@mathsy.com" },
        update: {},
        create: {
            email: "student@mathsy.com",
            name: "Sneha Student",
            password: studentPassword,
            role: Role.STUDENT,
            student: {
                create: {
                    tutorId: tutor.tutor?.id,
                },
            },
        },
    });

    // 2. Create Chapters & Topics
    console.log("Creating chapters and topics...");
    const chaptersData = [
        {
            name: "Algebra",
            topics: ["Linear Equations", "Quadratic Equations", "Polynomials"],
        },
        {
            name: "Trigonometry",
            topics: ["Trigonometric Ratios", "Identities", "Heights and Distances"],
        },
        {
            name: "Calculus",
            topics: ["Limits", "Derivatives", "Integration Basics"],
        },
    ];

    for (const chapter of chaptersData) {
        const createdChapter = await prisma.chapter.create({
            data: {
                name: chapter.name,
                topics: {
                    create: chapter.topics.map((topic, index) => ({
                        name: topic,
                        order: index + 1,
                    })),
                },
            },
            include: { topics: true },
        });

        // Mark some topics as completed for our demo student
        if (chapter.name === "Algebra") {
            for (const topic of createdChapter.topics) {
                await prisma.studentTopic.create({
                    data: {
                        studentId: (await prisma.student.findUnique({ where: { userId: student.id } }))!.id,
                        topicId: topic.id,
                        completedByTutor: true,
                        completedAt: new Date(),
                    },
                });
            }
        }
    }

    // 3. Create Questions
    console.log("Creating questions...");
    const allTopics = await prisma.topic.findMany();

    for (const topic of allTopics) {
        // Create 5 questions per topic (Mixed difficulties)
        const difficulties: Difficulty[] = ["EASY", "EASY", "MEDIUM", "MEDIUM", "HARD"];
        const importances: Importance[] = ["THREE_STAR", "FOUR_STAR", "FIVE_STAR", "FOUR_STAR", "THREE_STAR"];

        for (let i = 0; i < 5; i++) {
            await prisma.question.create({
                data: {
                    topicId: topic.id,
                    difficulty: difficulties[i],
                    importance: importances[i],
                    questionText: `Solve the problem for ${topic.name}: What is the value of $x$ in the equation $2x + 5 = ${10 + i}$?`,
                    solutionText: `Step 1: Subtract 5 from both sides. $2x = ${5 + i}$. Step 2: Divide by 2. $x = ${(5 + i) / 2}$.`,
                    options: ["1.5", "2.0", "2.5", "3.0"],
                    correctAnswer: `${(5 + i) / 2}`,
                },
            });
        }
    }

    console.log("Seed successful!");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });

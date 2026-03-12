import { db } from "@/lib/db";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { auth } from "@/auth";

export async function GET() {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
        return new NextResponse("Unauthorized", { status: 401 });
    }

    const students = await db.student.findMany({
        include: { user: true, tutor: { include: { user: true } } },
        orderBy: { enrolledAt: "desc" },
    });

    return NextResponse.json(students);
}

export async function POST(req: Request) {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
        return new NextResponse("Unauthorized", { status: 401 });
    }

    try {
        const { name, email, password, tutorId } = await req.json();

        if (!name || !email || !password) {
            return new NextResponse("Missing fields", { status: 400 });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const student = await db.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role: "STUDENT",
                student: {
                    create: {
                        tutorId: tutorId || null,
                    },
                },
            },
            include: { student: true },
        });

        return NextResponse.json(student);
    } catch (error: any) {
        if (error.code === "P2002") {
            return new NextResponse("Email already exists", { status: 400 });
        }
        return new NextResponse("Internal Error", { status: 500 });
    }
}

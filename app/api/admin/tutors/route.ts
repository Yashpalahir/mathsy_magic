import { db } from "@/lib/db";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { auth } from "@/auth";

export async function GET() {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
        return new NextResponse("Unauthorized", { status: 401 });
    }

    const tutors = await db.tutor.findMany({
        include: { user: true },
        orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(tutors);
}

export async function POST(req: Request) {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
        return new NextResponse("Unauthorized", { status: 401 });
    }

    try {
        const { name, email, password, bio } = await req.json();

        if (!name || !email || !password) {
            return new NextResponse("Missing fields", { status: 400 });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const tutor = await db.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role: "TUTOR",
                tutor: {
                    create: { bio },
                },
            },
            include: { tutor: true },
        });

        return NextResponse.json(tutor);
    } catch (error: any) {
        if (error.code === "P2002") {
            return new NextResponse("Email already exists", { status: 400 });
        }
        return new NextResponse("Internal Error", { status: 500 });
    }
}

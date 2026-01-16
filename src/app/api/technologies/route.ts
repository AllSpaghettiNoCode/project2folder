import { NextRequest, NextResponse } from "next/server";
import { getTechnologies, createTechnology } from "@/tools/DataManager";

export async function GET() {
    try {
        const data = await getTechnologies();
        return NextResponse.json(data, { status: 200 });
    } catch (error: any) {
        console.error("Failed to fetch technologies:", error);
        return NextResponse.json(
            { error: "Failed to fetch technologies", details: error.message },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        return await createTechnology(request);
    } catch (error: any) {
        console.error("Failed to create technology:", error);
        return NextResponse.json(
            { error: "Failed to create technology", details: error.message },
            { status: 500 }
        );
    }
}

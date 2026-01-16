//import required stuff
import { NextRequest, NextResponse } from "next/server";
import { createCourse } from "@/tools/DataManager";

//POST request for creating a new course
export async function POST(request: NextRequest) {
    try {
        return await createCourse(request);
    } catch (error: any) {
        //throw error messgae
        console.error("Error creating course:", error);
        return NextResponse.json(
            { error: "Failed to create course", details: error.message},
            { status: 500 }
        );
    }
}
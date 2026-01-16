//import courses to get and create them
import { NextRequest, NextResponse } from "next/server";
import { getCourses, createCourse } from "@/tools/DataManager";

//return course docs
export async function GET() {
    try {
        const result = await getCourses();
        return NextResponse.json(result, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

//post request to make a new course
export async function POST(request: NextRequest) {
    try {
        return await createCourse(request);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
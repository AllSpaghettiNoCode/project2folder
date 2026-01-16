//import update and delete and nextrequest
import { updateCourse, deleteCourse } from "@/tools/DataManager";
import { NextRequest } from "next/server";

//PUT request (for updating)
export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return await updateCourse(request, id);
}

//DELETE request (for deleting)
export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return await deleteCourse(id);
}
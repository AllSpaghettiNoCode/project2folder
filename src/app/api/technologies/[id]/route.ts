//imports
import { NextRequest, NextResponse } from "next/server";
import { updateTechnology, deleteTechnology } from "@/tools/DataManager";

//PUT request to update techs
export async function PUT(request: NextRequest, context: { params: Promise<{ id: string }> }) {
    const { id } = await context.params;
    try {
        return await updateTechnology(request, id);
    } catch (error: any) {
        return NextResponse.json(
            { error: "Failed to update technology", details: error.message },
            { status: 500 }
        );
    }
}

//delete tech
export async function DELETE(request: NextRequest, context: { params: Promise<{ id: string }> }) {
    const { id } = await context.params;
    try {
        return await deleteTechnology(id);
    } catch (error: any) {
        return NextResponse.json(
            { error: "Failed to delete technology", details: error.message },
            { status: 500 }
        );
    }
}
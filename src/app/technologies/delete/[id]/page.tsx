import { getTechnologies } from "@/tools/DataManager";
import DeleteTechnologyClient from "./DeleteTechnologyClient";

export default async function DeleteTechnologyPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    // fetch all techs & find the one user wants to delete
    const techs = await getTechnologies();
    const tech = techs.find(t => t._id === id);

    if (!tech) {
        return (
            <main className="p-10">
                <h1 className="text-2xl font-bold text-red-600">Technology not found.</h1>
                <a href="/" className="text-blue-600 underline">Back to home</a>
            </main>
        );
    }

    return (
        <DeleteTechnologyClient techId={id} techName={tech.name} />
    );
}

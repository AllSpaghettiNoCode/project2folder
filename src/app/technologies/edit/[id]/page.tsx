//imports again
import { getCourses, getTechnologies } from "@/tools/DataManager";
import TechnologyForm from "@/app/components/TechnologyForm";

interface EditTechProps {
    params: Promise<{ id: string }>;
}

export default async function EditTechnologyPage({ params }: EditTechProps) {
    const { id } = await params;
    const techs = await getTechnologies();
    const courses = await getCourses();
    const tech = techs.find(t => t._id === id);

    //if no tech exists, return error banner
    if (!tech) return <p className="p-10 text-red-500">Technology not found!</p>;

    return (
        <main className="p-10">
            <h1 className="text-3xl font-bold mb-6">Edit Technology</h1>
            <TechnologyForm
                mode="edit"
                technologyId={id}
                initialName={tech.name}
                initialDescription={tech.description}
                initialDifficulty={tech.difficulty}
                initialCourses={tech.courses}
                availableCourses={courses}
            />
        </main>
    );
}
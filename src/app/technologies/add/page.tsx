//imports
import TechnologyForm from "@/app/components/TechnologyForm";
import { getCourses } from "@/tools/DataManager";

export default async function AddTechnologyPage() {
    const courses = await getCourses();

    return (
        <main className="p-10">
            <h1 className="text-3xl font-bold mb-6">Add New Technology</h1>
            <TechnologyForm mode="add" availableCourses={courses} />
        </main>
    );
}
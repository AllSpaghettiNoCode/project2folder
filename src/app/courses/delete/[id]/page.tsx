import { getCourses } from "@/tools/DataManager";
import CourseDeleteClient from "./CourseDeleteClient";

export default async function DeleteCoursePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    const courses = await getCourses();
    const course = courses.find(c => c._id === id);

    if (!course) {
        return (
            <main className="p-10">
                <h1 className="text-2xl font-bold text-red-600">Course not found.</h1>
                <a href="/" className="text-blue-600 underline">Back to home</a>
            </main>
        );
    }

    return (
        <CourseDeleteClient courseId={id} courseCode={course.code} courseName={course.name} />
    );
}

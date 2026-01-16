//import the form
import CourseForm from "@/app/components/CourseForm";

export default function AddCoursePage() {
    return (
        <main className="p-10">
            <h1 className="text-3xl font-bold mb-6">Add New Course</h1>
            {/* use courseform with add mode */}
            <CourseForm mode="add" />
        </main>
    );
}
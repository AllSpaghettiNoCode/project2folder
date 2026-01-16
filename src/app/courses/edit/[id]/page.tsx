//import stuff for the millionth time
import { getCourses } from "@/tools/DataManager";
import CourseForm from "@/app/components/CourseForm";

//props for course form
interface EditCourseProps {
    params: Promise<{ id: string}>;
}

export default async function EditCoursePage({params}: EditCourseProps) {
    const { id } = await params;
    const courses = await getCourses();
    const course = courses.find(c => c._id === id);

    if (!course) return <p className="p-10 text-red-500">Course not found!</p>

    return (
        <main className="p-10">
            <h1 className="text-3xl font-bold mb-6">Edit Course</h1>
            <CourseForm
                mode="edit"
                courseId={id}
                initialCode={course.code}
                initialName={course.name}
                disableCode={true}
            />
        </main>
    );
}
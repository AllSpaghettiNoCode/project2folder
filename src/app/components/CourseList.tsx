//import course model
import { Course } from "@/tools/course.model";

interface CourseListProps {
    courses: Course[];
}

//for each course added, display info
export default function CourseList({ courses }: CourseListProps) {
    return (
        <table className="min-w-full bg-transparent text-slate-800">
            <thead className="bg-white/70 glass-card">
                <tr>
                    {/* table headers for each category */}
                    <th className="p-3 border font-semibold">Code</th>
                    <th className="p-3 border font-semibold">Name</th>
                    <th className="p-3 border font-semibold">Actions</th>
                </tr>
            </thead>

            <tbody>
                {courses.map((course) => (
                    <tr key={course._id} className="hover:bg-white/40 even:bg-gray-50 transition">
                        <td className="p-3 border">{course.code}</td>
                        <td className="p-3 border">{course.name}</td>

                        <td className="p-3 border flex gap-2">
                            <a
                                /* redirect each category edit to its respective ID for below buttons*/
                                href={`/courses/edit/${course._id}`}
                                className="action-btn btn-edit"
                            >
                                Edit
                            </a>
                            <a
                                href={`/courses/delete/${course._id}`}
                                className="action-btn btn-delete"
                            >
                                Delete
                            </a>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
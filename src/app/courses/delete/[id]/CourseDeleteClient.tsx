"use client";

import { useRouter } from "next/navigation";

interface Props {
    courseId: string;
    courseCode: string;
    courseName: string;
}

export default function CourseDeleteClient({ courseId, courseCode, courseName }: Props) {
    const router = useRouter();

    const handleDelete = async () => {
        const res = await fetch(`/api/courses/${courseId}`, {
            method: "DELETE"
        });

        if (res.status === 200) {
            router.push("/")
        } else {
            alert("Error deleting course.");
        }
    };

    return (
        <main className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="glass-card soft-shadow p-10 text-center space-y-6 max-w-md">
                <h1 className="text-3xl font-bold text-gray-800 drop-shadow-sm">
                    Delete Course?
                </h1>

                <p className="text-lg text-gray-700">
                    Are you sure you want to delete 
                    <span className="font-semibold text-red-600"> {courseCode} - {courseName} </span>?
                </p>

                <div className="flex justify-center gap-4 pt-4">
                    <button
                        onClick={handleDelete}
                        className="px-4 py-2 rounded-lg font-semibold bg-red-500 text-white shadow-md hover:bg-red-600 hover:shadow=lg transition"
                    >
                        Yes, Delete
                    </button>

                    <button
                        onClick={() => router.push("/")}
                        className="px-4 py-2 rounded-lg font-semibold bg-gray-300 text-gray-800 hover:bg-gray-400 shadow hover:shadow-md transition"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </main>
    );
}

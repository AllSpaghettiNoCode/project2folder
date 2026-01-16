"use client";

//imports
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { sendJSONData } from "@/tools/Toolkit";
import { Course } from "@/tools/course.model";

interface TechnologyFormProps {
    //do the same as the Course
    mode: "add" | "edit";
    initialName?: string;
    initialDescription?: string;
    initialDifficulty?: number;
    initialCourses?: string[];
    availableCourses: Course[];
    technologyId?: string;
}

export default function TechnologyForm({
    mode,
    initialName = "",
    initialDescription = "",
    initialDifficulty = 1,
    initialCourses = [],
    availableCourses,
    technologyId
}: TechnologyFormProps) {

    //set use states
    const [name, setName] = useState(initialName);
    const [description, setDescription] = useState(initialDescription);
    const [difficulty, setDifficulty] = useState(initialDifficulty);
    const [selectedCourses, setSelectedCourses] = useState(initialCourses);
    const [errorMsg, setErrorMsg] = useState("");
    const router = useRouter();

    //course toggle handler
    function toggleCourses(code: string) {
        setSelectedCourses(prev =>
            prev.includes(code)
                ? prev.filter(c => c !== code)
                : [...prev, code]
        );
    }

    //form handler
    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        //form validation
        if (!name.trim() || !description.trim()) {
            setErrorMsg("Technology name and/or description are required!");
            return;
        }

        //make the payload for sendJSONData
        const payload = { name, description, difficulty, courses: selectedCourses };


        //construct url, if we edit a course, use the routing instead
        const url = mode === "edit" && technologyId ? `/api/technologies/${technologyId}` : `/api/technologies`;
        const method = mode === "edit" ? "PUT" : "POST";

        //send the data
        const response = await sendJSONData(url, payload, method);

        //go back to admin page
        if (response?.status === 200) {
            router.push("/")
        } else {
            setErrorMsg(response?.data?.error || "Error saving technology.");
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 shadow rounded">
            {/* error displayer */}
            {errorMsg && (
                <div className="glass-card soft-shadow p-4 border-l-4 border-red-500 text-red-700">
                    {errorMsg}
                </div>
            )}

            {/* tech name */}
            <div>
                <label className="block font-semibold mb-1">Technology Name:</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-3 rounded-lg border bg-white/70 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-300 shadow-sm"
                />
            </div>

            {/* course description */}
            <div>
                <label className="block font-semibold mb-1">Description:</label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full p-3 rounded-lg border bg-white/70 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-300 shadow-sm h-32"
                />
            </div>

            {/* course difficulty */}
            <div>
                <label className="block font-semibold">Difficulty:</label>
                <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(Number(e.target.value))}
                    className="w-full p-3 rounded-lg border bg-white/70 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-300 shadow-sm"
                >
                    {/* construct array of 5 boxes */}
                    {[1, 2, 3, 4, 5].map(n => (
                        <option key={n} value={n}>{n}</option>
                    ))}
                </select>
            </div>

            {/* course checkboxes */}
            <div>
                <label className="block font-semibold mb-2">Used in courses:</label>
                <div className="grid gap-2">
                    {availableCourses.map(course => (
                        <label key={course._id} className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={selectedCourses.includes(course.code)}
                                onChange={() => toggleCourses(course.code)}
                            />
                            {course.code} {course.name}
                        </label>
                    ))}
                </div>
            </div>

            {/* buttons */}
            <div className="flex gap-3">
                <button
                    type="submit"
                    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
                        Ok
                </button>

                <button
                    type="button"
                    onClick={() => router.push("/")}
                    className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
                >
                    Cancel
                </button>
                    
            </div>
        </form>
    );
}
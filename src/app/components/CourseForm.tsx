"use client";

//usestates for handling boxes and sendJSONData for obvious reasons god its 3am
import React, { useState } from "react";
import { sendJSONData } from "@/tools/Toolkit";
import { useRouter } from "next/navigation";

//form props for course
interface CourseFormProps {
    mode: "add" | "edit"; // since if we were to do a single request, it would give up and crash, we do this to specify the type
    initialCode?: string;
    initialName?: string;
    disableCode?: boolean; //for disabling the box when editing a course
    courseId?: string;
}

export default function CourseForm({
    mode,
    initialCode = "",
    initialName = "",
    disableCode = false,
    courseId
}: CourseFormProps) {
    //set up usestates
    const [code, setCode] = useState(initialCode);
    const [name, setName] = useState(initialName);
    const [errorMsg, setErrorMsg] = useState("");
    const router = useRouter();

    //add required preventdefault
    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        //validation for fields
        if (!code.trim() || !name.trim()) {
            setErrorMsg("Course code and/or name are required!");
            return;
        }

        //construct payload to send
        const payload = { code: code.toUpperCase(), name };

        //tell sendjsondata to send payload to courses route if we're adding a new one
        let url = "/api/courses";
        //if we're editing a course, switch it up to send it to the objectID instead
        if (mode === "edit" && courseId) {
            url = `/api/courses/${courseId}`;
        }

        //send it away!
        const response = await sendJSONData(url, payload, mode === "edit" ? "PUT" : "POST");

        //if all is well, go back to the admin page
        if (response?.status === 200) {
            router.push("/");
            return;
        }

        //display error
        setErrorMsg(response?.data?.error || "Could not save course! :(");
    }

    //site design stuff here
    return (
        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 shadow rounded">
            {/* error message displayer */}
            {errorMsg && (
                <div className="p-3 bg-red-100 text-red-700 border border-red-400 rounded">
                    {errorMsg}
                </div>
            )}

            {/* course code */}
            <div>
                <label className="block font-semibold mb-1">Course Code:</label>
                <input
                    type="text"
                    value={code}
                    disabled={disableCode}
                    onChange={(e) => setCode(e.target.value)}
                    className={`w-full p-2 border rounded ${disableCode ? "bg-gray-200 text-gray-500" : "bg-white"}`}
                />
            </div>

            {/* course name */}
            <div>
                <label className="block font-semibold mb-1">Name:</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-2 border rounded"
                />
            </div>

            {/* ok and cancel buttons */}
            <div className="flex gap-3">
                <button
                    type="submit"
                    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                >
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
//import all datamanager utils and lists
import { getCourses, getTechnologies } from "@/tools/DataManager";
import TechnologyList from "./components/TechnologyList";
import CourseList from "./components/CourseList";

//force page to be dynamic instead of static
export const dynamic = "force-dynamic";
export const revalidate = 0;

//fetch techs and courses
export default async function Home() {
  const technologies = await getTechnologies();
  const courses = await getCourses();

  //display page itself here
  return (
    <main className="min-h-screen bg-gray-100 text-gray-900 p-10">
      <div className="max-w-6xl mx-auto">

        {/* page title */}
        <h1 className="text-4xl font-bold mb-10 text-gray-800">
          Tech Roster Admin
        </h1>

        {/* available tech section */}
        <section className="mb-16">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-2xl font-semibold text-gray-700">Technologies</h2>

            {/* add new tech */}
            <a
              href="/technologies/add"
              className="px-4 py-2 rounded-lg font-semibold bg-white/60 hover:bg-white/90 shadow-md hover:shadow-xl border border-white/40 hover:border-white text-blue-800 hover:text-blue-900 transition"
            >
              + Add Technology
            </a>
          </div>

          <div className="glass-card soft-shadow p-4">
            <TechnologyList technologies={technologies} />
          </div>
        </section>

        {/* main courses section */}
        <section>
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-2xl font-semibold text-gray-700">Courses</h2>

            {/* add new course */}
            <a
              href="/courses/add"
              className="px-4 py-2 rounded-lg font-semibold bg-white/60 hover:bg-white/90 shadow-md hover:shadow-xl border border-white/40 hover:border-white text-blue-800 hover:text-blue-900 transition"
            >
              + Add Course
            </a>
          </div>

          <div className="glass-card soft-shadow p-4">
            <CourseList courses={courses} />
          </div>
        </section>
      </div>
    </main>
  );
}
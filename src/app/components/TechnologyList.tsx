//import tech model
import { Technology } from "@/tools/tech.model";

//props for list
interface TechnologyListProps {
    technologies: Technology[];
}

export default function TechnologyList({ technologies }: TechnologyListProps) {
    return (
        //display tech list with categories
        <table className="min-w-full bg-transparent text-slate-800">
            <thead className="bg-white/70 glass-card">
                <tr>
                    <th className="p-3 border font-semibold">Name</th>
                    <th className="p-3 border font-semibold">Difficulty</th>
                    <th className="p-3 border font-semibold">Courses</th>
                    <th className="p-3 border font-semibold">Actions</th>
                </tr>
            </thead>

            <tbody>
                {technologies.map((tech) => (
                    <tr key={tech._id} className="hover:bg-white/40 transition">
                        <td className="p-3 border">{tech.name}</td>
                        <td className="p-3 border">{tech.difficulty}</td>

                        <td className="p-3 border text-sm text-gray-700">
                            {tech.courses.join(", ")}
                        </td>

                        <td className="p-3 border flex gap-2">
                            <a
                                href={`/technologies/edit/${tech._id}`}
                                className="action-btn btn-edit"
                            >
                                Edit
                            </a>

                            <a
                                href={`/technologies/delete/${tech._id}`}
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
// JSON datatypes
export interface Technology {
    _id:         string;
    name:        string;
    description: string;
    difficulty:  number;
    courses:     string[];
}

export interface Course {
    _id: string;
    code: string;
    name: string;
}

// property drilling datatypes
export interface ComponentProps {
    technologies:Technology[];
    courses: Course[];
}
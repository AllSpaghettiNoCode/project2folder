//import objectid
import { ObjectId } from "mongodb";

export interface TechnologyDocument {
    _id: ObjectId;
    name: string;
    description: string;
    difficulty: number;
    courses: string[];
}

export interface Technology {
    _id: string;
    name: string;
    description: string;
    difficulty: number;
    courses: string[];
}
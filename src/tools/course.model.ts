//objectID for docs
import { ObjectId } from "mongodb";

export interface CourseDocument {
    _id: ObjectId;
    code: string;
    name: string;
}

export interface Course {
    _id: string;
    code: string;
    name: string;
}
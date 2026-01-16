import { MongoClient, InsertOneResult, UpdateResult, ObjectId, DeleteResult } from "mongodb";
import { NextRequest, NextResponse } from 'next/server';
import sanitizeHtml from 'sanitize-html';
import { Technology, Course } from "@/tools/data.model";

// MongoDB constants
const MONGO_URL:string = process.env.MONGO_URL || "mongodb://mongo:27017/";
const MONGO_DB_NAME:string = "dbTechs";	
const MONGO_TECHS:string = "technologies";
const MONGO_COURSES: string = "courses";

export async function getTechnologies() {
    // construct a MongoClient object
    let mongoClient: MongoClient = new MongoClient(MONGO_URL);

    let techArray:Technology[];
    try {
        await mongoClient.connect();
        // get JSON data from mongoDB server (ASYNC task)
        techArray = await mongoClient.db(MONGO_DB_NAME).collection<Technology>(MONGO_TECHS).find().toArray();
        
        techArray = techArray.map((tech: any) => ({
            _id: tech._id.toString(),
            name: tech.name,
            description: tech.description,
            difficulty: tech.difficulty,
            courses: tech.courses.map((c: any) =>
                typeof c === "string" ? c : c.code
            )
        }));
    } catch (error:any) {
        console.log(`>>> ERROR : ${error.message}`);
        throw error;
    } finally {
        mongoClient.close();
    }

    return techArray;
}

export async function createTechnology(request: NextRequest) {
    let mongoClient: MongoClient = new MongoClient(MONGO_URL);
    try {
        await mongoClient.connect(); 				
        // fetch the body from the request (async task)
        const body:any = await request.json();

        //make sure the name and description fields are required
        if (!body.name?.trim() || !body.description?.trim()) {
            return NextResponse.json({ error: "Name and description are requied!"}, { status: 400});
        }

        // sanitizing incoming JSON data
		body.name = sanitizeHtml(body.name);
		body.description = sanitizeHtml(body.description);
		body.difficulty = Number(sanitizeHtml(body.difficulty));
		body.courses = body.courses.map((c: string) => sanitizeHtml(c));

        // insert new Technology document to the collection
        let result:InsertOneResult = await mongoClient.db(MONGO_DB_NAME).collection<Technology>(MONGO_TECHS).insertOne(body);

        return NextResponse.json(result, {status: 200});
    } catch (error:any) {
        return NextResponse.json({error: error.message}, {status: 500});
    } finally {
        mongoClient.close();
    }
}

export async function updateTechnology(request: NextRequest, id:string) {
    let mongoClient: MongoClient = new MongoClient(MONGO_URL);
    try {
        await mongoClient.connect(); 	

        // sanitize id and convert to ObjectId
        let techID:ObjectId = new ObjectId(sanitizeHtml(id));

        // fetch the body from the request (async task)
        const body:any = await request.json();

        //make fields required
        if (!body.name?.trim() || !body.description?.trim()) {
            return NextResponse.json({ error: "Name and description are required" }, { status: 400 });
        }

        // sanitizing incoming JSON data
		body.name = sanitizeHtml(body.name);
		body.description = sanitizeHtml(body.description);
		body.difficulty = Number(sanitizeHtml(body.difficulty));
		body.courses = body.courses.map((c: string) => sanitizeHtml(c));

        // update Technology document to the collection
        let selector = { _id: techID };
        let result:UpdateResult = await mongoClient.db(MONGO_DB_NAME).collection(MONGO_TECHS).updateOne(selector, { $set: body});

        if (result.matchedCount <= 0) {
            return NextResponse.json({error: "No technology documents found with ID"}, {status: 404});
        } else {
            // status code for updated
            return NextResponse.json(result, {status: 200});
        }
    } catch (error:any) {
        return NextResponse.json({error: error.message}, {status: 500});
    } finally {
        mongoClient.close();
    }
}

export async function deleteTechnology(id:string) {
    let mongoClient: MongoClient = new MongoClient(MONGO_URL);
    try {
        await mongoClient.connect(); 

        // // sanitize id and convert to ObjectId
        let techID:ObjectId = new ObjectId(sanitizeHtml(id));

        // delete document
        let result:DeleteResult = await mongoClient.db(MONGO_DB_NAME).collection(MONGO_TECHS).deleteOne({ _id: techID });

        // check if deleted correctly
        if (result.deletedCount <= 0) {
            return NextResponse.json({error: "No technology documents found with ID"}, {status: 404});
        } else {
            // status code for deleted
            return NextResponse.json(result, {status: 200});
        }
    } catch (error:any) {
        return NextResponse.json({error: error.message}, {status: 500});
    } finally {
        mongoClient.close();
    }
}


//get all concurrent courses from mongo
export async function getCourses() {
    //connect
    let mongoClient: MongoClient = new MongoClient(MONGO_URL);
    let courseArray: Course[];

    try {
        await mongoClient.connect();
        //find courses
        courseArray = await mongoClient.db(MONGO_DB_NAME).collection<Course>(MONGO_COURSES).find().toArray();
        //for each course, assign an ID
        courseArray.forEach((c: Course) => c._id = c._id.toString());
    }
    catch (error: any) {
        console.log(`>>> ERROR : ${error.message}`);
        throw error;
    }
    finally {
        mongoClient.close();
    }

    return courseArray;
}

//create course
export async function createCourse(request: NextRequest) {
    //connect once again
    let mongoClient: MongoClient = new MongoClient(MONGO_URL);

    try {
        await mongoClient.connect();
        const body: any = await request.json();

        //check if fields are empty, and alert user if so
        if (!body.code?.trim() || !body.name?.trim()) {
            return NextResponse.json({ error: "Course code and/or name are required!" }, {status: 400 });
        }

        //sanitize each field (code is optional but just in case)
        body.code = sanitizeHtml(body.code.toUpperCase());
        body.name = sanitizeHtml(body.name);

        //prevent adding the same course code
        let existing = await mongoClient.db(MONGO_DB_NAME).collection(MONGO_COURSES).findOne({ code: body.code});

        //if found, alert user.
        if (existing) {
            return NextResponse.json({ error: `Course code '${body.code}' already exists!` }, { status: 409 });
        }

        //if no existing course code found, slap that bad boy in
        let result: InsertOneResult = await mongoClient.db(MONGO_DB_NAME).collection<Course>(MONGO_COURSES).insertOne(body);

        //return success
        return NextResponse.json(result, { status: 200 });
    }
    catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
    finally {
        mongoClient.close();
    }
}

//update courses
export async function updateCourse(request: NextRequest, id: string) {
    let mongoClient: MongoClient = new MongoClient(MONGO_URL);

    try {
        await mongoClient.connect();
        let courseID: ObjectId = new ObjectId(sanitizeHtml(id));
        const body: any = await request.json();

        //make sure course code and name are required
        if (!body.code?.trim() || !body.name?.trim()) {
            return NextResponse.json({ error: "Course code and/or name are required!"}, { status: 400} );
        }

        //sanitize code and name
        body.code = sanitizeHtml(body.code.toUpperCase());
        body.name = sanitizeHtml(body.name);

        //update happens here
        let result: UpdateResult = await mongoClient.db(MONGO_DB_NAME).collection(MONGO_COURSES).updateOne({ _id: courseID}, { $set: body });

        //check if result wasnt successful
        if (result.matchedCount <= 0) {
            return NextResponse.json({ error: "Course not found" }, { status: 404});
        }

        //return fresh data if successful
        return NextResponse.json(result, { status: 200 });
    }
    //catch usual errors
    catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
    finally {
        mongoClient.close();
    }
}

//functionality for deleting a course
export async function deleteCourse(id: string) {
    //connection
    let mongoClient: MongoClient = new MongoClient(MONGO_URL);

    try {
        await mongoClient.connect();
        let courseID: ObjectId = new ObjectId(sanitizeHtml(id));

        //delete it
        let result: DeleteResult = await mongoClient.db(MONGO_DB_NAME).collection(MONGO_COURSES).deleteOne({ _id: courseID });

        //do the same as the rest, do i really need comments here?
        if (result.deletedCount <= 0) {
            return NextResponse.json({ error: "Course not found" }, { status: 404 });
        }

        return NextResponse.json(result, { status: 200 });
    }
    catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
    finally {
        mongoClient.close();
    }
}
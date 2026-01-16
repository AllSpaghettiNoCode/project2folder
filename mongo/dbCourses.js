//drop collection if exists, as per usual
db.courses.drop();

//insert only the codes and names
db.courses.insertMany([
    { code: "APPD1001", name: "User Interface Design and Development" },
    { code: "INET2005", name: "Web Application Programming I" },
    { code: "PROG1400", name: "Intro to Object Oriented Programming" },
    { code: "PROG1700", name: "Logic and Programming" },
    { code: "PROG2700", name: "Client Side Programming" },
    { code: "PROG3017", name: "Full Stack Programming" },
    { code: "WEBD1000", name: "Website Development" },
    { code: "WEBD3000", name: "Web Application Programming II" },
    { code: "WEBD3027", name: "Developing for Content Management Systems" },
    { code: "WEBD3031", name: "Integrated Project – Web Programming" },
    { code: "WEBD3100", name: "Web Design Fundamentals" },
    { code: "ISEC2055", name: "Web App Security" }
]);
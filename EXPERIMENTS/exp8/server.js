
const { MongoClient } = require("mongodb");
require("dotenv").config();

const client = new MongoClient(process.env.MONGO_URI);

async function main() {
    try {
        await client.connect();

        console.log("MongoDB Connected Successfully!");

        const db = client.db("studentDB");

        const students = db.collection("students");

        await students.insertOne({
            name: "Bishesh",
            rollNo: 101,
            course: "BCA"
        });

        console.log("Database: studentDB");
        console.log("Collection: students");
        console.log("Student inserted successfully!");

    } catch (error) {
        console.log("Error:", error);
    } finally {
        await client.close();
    }
}

main();

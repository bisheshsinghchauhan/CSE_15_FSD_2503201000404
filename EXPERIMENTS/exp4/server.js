
import express from "express";
import { buildSchema } from "graphql";
import { createHandler } from "graphql-http/lib/use/express";
import { ruruHTML } from "ruru/server";

const app = express();

// Sample data
let students = [
  { id: "1", name: "Bishesh", age: 20 },
  { id: "2", name: "Rahul", age: 21 }
];

// GraphQL Schema
const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    age: Int!
  }

  type Query {
    hello: String
    students: [Student]
  }

  type Mutation {
    addStudent(name: String!, age: Int!): Student
  }
`);

// Resolver functions
const root = {
  hello: () => "Welcome to Express GraphQL API!",

  students: () => students,

  addStudent: ({ name, age }) => {
    const student = {
      id: String(students.length + 1),
      name,
      age
    };

    students.push(student);
    return student;
  }
};

// GraphQL API route
app.all(
  "/graphql",
  createHandler({
    schema,
    rootValue: root
  })
);

// GraphiQL interface
app.get("/", (req, res) => {
  res.type("html");
  res.end(ruruHTML({ endpoint: "/graphql" }));
});

// Start server
app.listen(4000, () => {
  console.log("Server running at http://localhost:4000");
});

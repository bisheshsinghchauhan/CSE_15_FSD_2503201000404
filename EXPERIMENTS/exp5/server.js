
import express from "express";
import { buildSchema } from "graphql";
import { createHandler } from "graphql-http/lib/use/express";
import { ruruHTML } from "ruru/server";

const app = express();

// Sample user data
let users = [
  { id: "1", name: "Bishesh", age: 20 },
  { id: "2", name: "Rahul", age: 21 }
];

// GraphQL schema
const schema = buildSchema(`
  type User {
    id: ID!
    name: String!
    age: Int!
  }

  type Query {
    hello: String
    users: [User]
    user(id: ID!): User
  }

  type Mutation {
    addUser(name: String!, age: Int!): User
  }
`);

// Resolvers
const root = {
  hello: () => "Welcome to Express GraphQL API!",

  users: () => users,

  user: ({ id }) => users.find(user => user.id === id),

  addUser: ({ name, age }) => {
    const newUser = {
      id: String(users.length + 1),
      name,
      age
    };

    users.push(newUser);
    return newUser;
  }
};

// GraphQL endpoint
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

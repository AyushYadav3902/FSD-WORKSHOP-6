import express from "express";
import { buildSchema } from "graphql";
import { createHandler } from "graphql-http/lib/use/express";

const app = express();

const users = [
    { id: "1", name: "Chandan", role: "Developer" },
    { id: "2", name: "Aviral", role: "Student" },
    { id: "3", name: "Chandan Yadav", role: "Employee" }
];

// GraphQL Schema
const schema = buildSchema(`
    type User {
        id: ID!
        name: String!
        role: String!
    }

    type Query {
        users: [User]
        user(id: ID!): User
    }

    type Mutation {
        addUser(name: String!, role: String!): User
    }
`);

// Resolver functions
const rootValue = {
    users: () => users,

    user: ({ id }) => users.find((u) => u.id === id),

    addUser: ({ name, role }) => {
        const newUser = {
            id: String(users.length + 1),
            name,
            role
        };

        users.push(newUser);
        return newUser;
    },
};

// GraphQL endpoint
app.all(
    "/graphql",
    createHandler({
        schema,
        rootValue
    })
);

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000/graphql");
});
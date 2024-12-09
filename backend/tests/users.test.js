const supertest = require("supertest");
const app = require("../server"); // Express app
const mongoose = require("mongoose");
const api = supertest(app);
const { User } = require("../model/user");
const FormData = require("form-data");

beforeEach(async () => {
    await User.deleteMany({});
});

describe("User API tests", () => {
    let cookies = null;
    test("register a new user", async () => {
        const newUser = {
            username: "newuser",
            password: "newpassword",
            email: "newemail",
            phone: "newphone",
            city: "newcity",
            region: "newregion",
            fullName: "newFullName",
        };

        const response = await api
            .post("/user/sign-up")
            .send(newUser)
            .expect(201)
            .expect("Content-Type", /application\/json/);
        
        expect(response.body).toBe("User registered successfully");

        const usersAtEnd = await User.find({});
        expect(usersAtEnd).toHaveLength(1);
        expect(usersAtEnd[0].username).toBe(newUser.username);
    });

    test("login a user", async () => {
        const loginUser = {
            username: users[0].username,
            password: users[0].password,
        };

        await api
            .post("/user/login")
            .send(loginUser)
            .expect(200)
            .expect("Content-Type", /application\/json/);
    });

    test("get user by name", async () => {
        await api
            .post("/user/getUserByID")
            .send({ username: users[0].username })
            .expect(200)
            .expect("Content-Type", /application\/json/);
    });

    test("get user info", async () => {
        await api
            .post("/user/getUserInfo")
            .send({ username: users[0].username })
            .expect(200)
            .expect("Content-Type", /application\/json/);
    });

    test("delete a user", async () => {
        const loginUser = {
            username: users[0].username,
            password: users[0].password,
        };

        const loginResponse = await api
            .post("/user/login")
            .send(loginUser)
            .expect(200)
            .expect("Content-Type", /application\/json/);

        const token = loginResponse.headers["set-cookie"][0];

        await api
            .delete("/user/deleteUser")
            .set("Cookie", token)
            .expect(200);

        const usersAtEnd = await User.find({});
        expect(usersAtEnd).toHaveLength(users.length - 1);
    });

    test("update a user", async () => {
        const loginUser = {
            username: users[0].username,
            password: users[0].password,
        };

        const loginResponse = await api
            .post("/user/login")
            .send(loginUser)
            .expect(200)
            .expect("Content-Type", /application\/json/);

        const token = loginResponse.headers["set-cookie"][0];

        const updatedUser = {
            email: "updatedemail",
            phone: "updatedphone",
            city: "updatedcity",
            region: "updatedregion",
            fullName: "updatedFullName",
        };

        await api
            .put("/user/updateUser")
            .set("Cookie", token)
            .send(updatedUser)
            .expect(200);

        const userAtEnd = await User.findOne({ username: users[0].username });
        expect(userAtEnd.email).toBe(updatedUser.email);
    });

    test("get current user", async () => {
        const loginUser = {
            username: users[0].username,
            password: users[0].password,
        };

        const loginResponse = await api
            .post("/user/login")
            .send(loginUser)
            .expect(200)
            .expect("Content-Type", /application\/json/);

        const token = loginResponse.headers["set-cookie"][0];

        await api
            .get("/user/whoami")
            .set("Cookie", token)
            .expect(200)
            .expect("Content-Type", /application\/json/);
    });

    test("logout a user", async () => {
        const loginUser = {
            username: users[0].username,
            password: users[0].password,
        };

        const loginResponse = await api
            .post("/user/login")
            .send(loginUser)
            .expect(200)
            .expect("Content-Type", /application\/json/);

        const token = loginResponse.headers["set-cookie"][0];

        await api
            .post("/api/user/logout")
            .set("Cookie", token)
            .expect(200);
    });

    test("register user with existing username", async () => {
        const newUser = {
            username: users[0].username,
            password: "newpassword",
            email: "newemail",
            phone: "newphone",
            city: "newcity",
            region: "newregion",
            fullName: "newFullName",
        };

        await api
            .post("/user/sign-up")
            .send(newUser)
            .expect(400)
            .expect("Content-Type", /application\/json/);
    });

    test("register user with existing email", async () => {
        const newUser = {
            username: "newuser",
            password: "newpassword",
            email: users[0].email,
            phone: "newphone",
            city: "newcity",
            region: "newregion",
            fullName: "newFullName",
        };

        await api
            .post("/user/sign-up")
            .send(newUser)
            .expect(400)
            .expect("Content-Type", /application\/json/);
    });

    test("login with incorrect password", async () => {
        const loginUser = {
            username: users[0].username,
            password: "wrongpassword",
        };

        await api
            .post("/user/login")
            .send(loginUser)
            .expect(401)
            .expect("Content-Type", /application\/json/);
    });

    test("login with non-existing username", async () => {
        const loginUser = {
            username: "nonexistinguser",
            password: "password",
        };

        await api
            .post("/user/login")
            .send(loginUser)
            .expect(401)
            .expect("Content-Type", /application\/json/);
    });
});

afterAll(() => {
    mongoose.connection.close();
});

const mongoose = require("mongoose");
const supertest = require("supertest");
const app = require("../server"); // Express app
const api = supertest(app);
const Item = require("../model/itemModel");
const { User } = require("../model/user");
const FormData = require("form-data");
const fs = require("fs");
const Location = require("../model/locationModel");
const Category = require("../model/categoryModel");
const { describe } = require("node:test");

const items = [
    {
        title: "Mountain Bike",
        description:
            "A durable mountain bike for all terrains. Features 29-inch wheels, front suspension, and a lightweight aluminum frame.",
        price: 600,
        condition: "new",
        region: "Uusimaa",
        city: "Espoo",
        mainCategory: "Sporting Goods",
        subCategory1: "Outdoor Recreation",
        subCategory2: "Cycling",
        tags: ["mountain bike", "cycling", "sports"],
    },
    {
        title: "Winter Jacket",
        description:
            "Waterproof winter jacket with down insulation. Perfect for extreme cold conditions.",
        price: 200,
        condition: "new",
        region: "Lapland",
        city: "Rovaniemi",
        mainCategory: "Apparel & Accessories",
        subCategory1: "Clothing",
        subCategory2: "Outerwear",
        tags: ["winter jacket", "clothing", "warm"],
    },
];

describe("Item Controller", () => {
    let cookies = null;

    beforeAll(async () => {
        // Load JSON data
        const locations = JSON.parse(fs.readFileSync("locations.json", "utf8"));
        await Location.deleteMany({});
        await Location.insertMany(locations);
        const categories = JSON.parse(fs.readFileSync("categories.json", "utf8"));
        await Category.deleteMany({});
        await Category.insertMany(categories);

        await User.deleteMany({});
        const result = await api.post("/user/sign-up").send({
            username: "username",
            password: "password",
            email: "email",
            phone: "phone",
            city: "city",
            region: "region",
            fullName: "fullName",
        });

        const res = await api
            .post("/user/login")
            .send({ username: "username", password: "password" });

        // Set cookies for authentication
        if (res.headers["set-cookie"]) {
            cookies = res.headers["set-cookie"];  // Get access token from the response cookie
        } else {
            throw new Error("No cookies found in response");
        }
    });

    afterAll(() => {
        mongoose.connection.close();
    });

    describe("Given there are initially some items saved", () => {
        beforeEach(async () => {
            await Item.deleteMany({});
            await Promise.all(
                items.map((item) =>
                    api
                        .post("/api/item")
                        .set("Cookie", cookies)  // Include the cookie in each request
                        .type("form")
                        .field("metadata", JSON.stringify(item))
                )
            );
        });
        describe("GET /api/item", () => {
            it("should return all items as JSON when GET /api/items is called", async () => {
                const response = await api
                    .get("/api/item")
                    .set("Cookie", cookies)  // Include cookie here as well
                    .expect(200)
                    .expect("Content-Type", /application\/json/);

                expect(response.body).toHaveLength(items.length);
            });
        });
        describe("POST /api/item", () => {
            it("should create a new item when POST /api/items is called", async () => {
                const metadata = {
                    title: "iPhone 14 Pro",
                    description:
                        "Latest iPhone 14 Pro with 128GB storage and a triple-camera system. Color: Space Black.",
                    price: 1200,
                    condition: "new",
                    region: "Pirkanmaa",
                    city: "Tampere",
                    mainCategory: "Electronics",
                    subCategory1: "Communications",
                    subCategory2: "Telephony",
                    tags: ["iphone", "smartphone", "mobile"],
                };

                await api
                    .post("/api/item")
                    .set("Cookie", cookies)  // Include cookie here
                    .type("form")
                    .field("metadata", JSON.stringify(metadata))
                    .expect(201)
                    .expect("Content-Type", /application\/json/);

                const itemsAfterPost = await Item.find({});
                expect(itemsAfterPost).toHaveLength(items.length + 1);
            });

            it("should return 400 for an invalid metadata format when POST /api/items is called", async () => {
                await api
                    .post("/api/item")
                    .set("Cookie", cookies)  // Include cookie here
                    .type("form")
                    .field("metadata", "invalid metadata")
                    .expect(400);
            });
            
        });
        describe("GET /api/item/:id", () => {
            it("should return one item by ID when GET /api/items/:id is called", async () => {
                const item = await Item.findOne();
                await api
                    .get(`/api/item/${item._id}`)
                    .set("Cookie", cookies)  // Include cookie here
                    .expect(200)
                    .expect("Content-Type", /application\/json/);
            });

            it("should return 404 for a non-existing id", async () => {
                const nonExistentId = new mongoose.Types.ObjectId();
                await api.get(`/api/item/${nonExistentId}`).set("Cookie", cookies).expect(404);
            });
        });
        describe("DELETE /api/item/:id", () => {
            it("should delete an item by ID when DELETE /api/items/:id is called", async () => {
                const item = await Item.findOne();
                await api
                    .delete(`/api/item/${item._id}`)
                    .set("Cookie", cookies)  // Include cookie here
                    .expect(204);

                const itemsAfterDelete = await Item.find({});
                expect(itemsAfterDelete).toHaveLength(items.length - 1);
            });

            it("should return 404 for a non-existing id when DELETE /api/items/:id is called", async () => {
                const nonExistentId = new mongoose.Types.ObjectId();
                await api
                    .delete(`/api/item/${nonExistentId}`)
                    .set("Cookie", cookies)  // Include cookie here
                    .expect(404);
            });
        });
        describe("PUT /api/item/:id", () => {
            it("should update an item with partial data when PUT /api/items/:id is called", async () => {
                const item = await Item.findOne();
                const metadata = {
                    title: "iPhone 14 Pro",
                    description:
                        "Latest iPhone 14 Pro with 128GB storage and a triple-camera system. Color: Space Black.",
                    price: 1200,
                    condition: "new",
                    region: "Pirkanmaa",
                    city: "Tampere",
                    mainCategory: "Electronics",
                    subCategory1: "Communications",
                    subCategory2: "Telephony",
                    tags: ["iphone", "smartphone", "mobile"],
                };
                await api
                    .put(`/api/item/${item._id}`)
                    .set("Cookie", cookies)  // Include cookie here
                    .type("form")
                    .field("metadata", JSON.stringify(metadata))
                    .expect(200)
                    .expect("Content-Type", /application\/json/);

                const updatedItemCheck = await Item.findById(item._id);
                expect(updatedItemCheck.title).toBe(metadata.title);
                expect(updatedItemCheck.description).toBe(metadata.description);
            });

            it("should return 404 for an invalid id when PUT /api/item/:id is called", async () => {
                const nonExistentId = new mongoose.Types.ObjectId();
                await api
                    .put(`/api/item/${nonExistentId}`)
                    .set("Cookie", cookies)  // Include cookie here
                    .type("form")
                    .field("metadata", JSON.stringify(items[0]))
                    .expect(404);
            });
            it("should return 400 for an invalid id format when PUT /api/item/:id is called", async () => {
                const invalidId = "invalidId";
                await api
                    .put(`/api/item/${invalidId}`)
                    .set("Cookie", cookies)  // Include cookie here
                    .type("form")
                    .field("metadata", JSON.stringify(items[0]))
                    .expect(400);
            });
            it("should return 400 for an invalid metadata format when PUT /api/item/:id is called", async () => {
                const item = await Item.findOne();
                await api
                    .put(`/api/item/${item._id}`)
                    .set("Cookie", cookies)  // Include cookie here
                    .type("form")
                    .field("metadata", "invalid metadata")
                    .expect(400);
            });

        });

        describe("GET /api/profile/items/:userId", () => {
            it("should return all items for the given user ID", async () => {
                const user = await User.findOne({ username: "username" }); // Retrieve the user created in `beforeAll`

                const response = await api
                    .get(`/api/profile/items/${user._id}`)
                    .set("Cookie", cookies) // Use authentication cookies
                    .expect(200)
                    .expect("Content-Type", /application\/json/);

                expect(response.body).toHaveLength(items.length); // Expect the response to include all items for this user
            });

            it("should return 400 for an invalid user ID format", async () => {
                const invalidUserId = "invalidUserId";

                const response = await api
                    .get(`/api/profile/items/${invalidUserId}`)
                    .set("Cookie", cookies) // Use authentication cookies
                    .expect(400);
            });

            it("should return 404 if no items are found for the user", async () => {
                // Create a new user with no items
                const emptyUserResponse = await api.post("/user/sign-up").send({
                    username: "emptyuser",
                    password: "password",
                    email: "emptyuser@example.com",
                    phone: "0987654321",
                    city: "AnotherCity",
                    region: "AnotherRegion",
                    fullName: "Empty User",
                });

                const emptyUser = await User.findOne({ username: "emptyuser" });

                const response = await api
                    .get(`/api/profile/items/${emptyUser._id}`)
                    .set("Cookie", cookies) // Use authentication cookies
                    .expect(404);
                expect(response.body?.message).toBe("Items not found"); // Expect the response to include all items for this user

            });
        });
        describe("DELETE /api/profile/items/", () => {
            it("should delete all items for the given user ID", async () => {
                const user = await User.findOne({ username: "username" }); // Retrieve the user created in `beforeAll`

                const response = await api
                    .delete(`/api/profile/items/`)
                    .set("Cookie", cookies) // Use authentication cookies
                    .expect(204);

                const itemsAfterDelete = await Item.find({ userId: user._id });
                expect(itemsAfterDelete).toHaveLength(0); // Expect the response to include all items for this user
            });
        });
        describe("GET /api/item/search", () => {
            it("should return items matching the search query", async () => {
                const searchQuery = "mountain bike";
                const response = await api
                    .get(`/api/search?query=${searchQuery}`)
                    .set("Cookie", cookies) // Use authentication cookies
                    .expect(200)
                    .expect("Content-Type", /application\/json/);

                expect(response.body.items).toHaveLength(1); // Expect the response to include all items for this user
            });

            it("should return 200 if no items are found for the search query", async () => {
                const searchQuery = "nonexistent item";
                const response = await api
                    .get(`/api/search?query=${searchQuery}`)
                    .set("Cookie", cookies) // Use authentication cookies
                    .expect(200);
            });
        });

    });
});

// Helper function to create FormData
const createFormData = (item) => {
    const form = new FormData();
    form.append("metadata", JSON.stringify(item));
    return form;
};

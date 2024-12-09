const mongoose = require("mongoose");
const supertest = require("supertest");
const app = require("../server"); // Express app
const api = supertest(app);
const Item = require("../model/itemModel");
const { User } = require("../model/user");
const FormData = require("form-data");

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

    it("should return all items as JSON when GET /api/items is called", async () => {
      const response = await api
        .get("/api/item")
        .set("Cookie", cookies)  // Include cookie here as well
        .expect(200)
        .expect("Content-Type", /application\/json/);

      expect(response.body).toHaveLength(items.length);
    });

    it("should create a new item when POST /api/items is called", async () => {
      const metadata = JSON.stringify({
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
      });

      await api
        .post("/api/item")
        .set("Cookie", cookies)  // Include cookie here
        .type("form")
        .field("metadata", metadata)
        .expect(201)
        .expect("Content-Type", /application\/json/);

      const itemsAfterPost = await Item.find({});
      expect(itemsAfterPost).toHaveLength(items.length + 1);
    });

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

    it("should update an item with partial data when PUT /api/items/:id is called", async () => {
      const item = await Item.findOne();
      const metadata = JSON.stringify({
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
      });

      await api
        .put(`/api/item/${item._id}`)
        .set("Cookie", cookies)  // Include cookie here
        .type("form")
        .field("metadata", metadata)
        .expect(200)
        .expect("Content-Type", /application\/json/);

      const updatedItemCheck = await Item.findById(item._id);
      //expect(updatedItemCheck.title).toBe(metadata.title);
      //expect(updatedItemCheck.description).toBe(metadata.description);
    });

    it("should return 404 for an invalid id when PUT /api/item/:id is called", async () => {
      const nonExistentId = new mongoose.Types.ObjectId();
      await api
        .put(`/api/item/${nonExistentId}`)
        .set("Cookie", cookies)  // Include cookie here
        .type("form")
        .field("metadata", JSON.stringify({}))
        .expect(404);
    });
  });
});

// Helper function to create FormData
const createFormData = (item) => {
  const form = new FormData();
  form.append("metadata", JSON.stringify(item));
  return form;
};

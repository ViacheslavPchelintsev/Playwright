import { test, expect } from "@playwright/test";

test.describe("API tests", () => {
  let token;

  test.beforeEach(async ({ request }) => {
    const response = await request.post("/api/auth/signin", {
      data: {
        email: "vp5@gmail.com",
        password: "Qwerty123",
      },
    });
    token = response.headers()["set-cookie"].split(";")[0];
  });

  //   test("Set authentication token", async ({ request }) => {
  //     const response = await request.post("/api/auth/signin", {
  //       data: {
  //         email: "vp3@gmail.com",
  //         password: "Qwerty123",
  //       },
  //     });
  //     expect(response.status()).toBe(200);
  //     console.log(response.headers()["set-cookie"].split(";")[0]);
  //     token = response.headers()["set-cookie"].split(";")[0];
  //   });

  test("User profile", async ({ request }) => {
    const response = await request.get("/api/users/profile", {
      headers: {
        cookie: token,
      },
    });

    expect(response.status()).toBe(200);
    const data = await response.json();
    console.log(data);
    expect(data).toHaveProperty("data.lastName", "Silver");
    expect(data).toHaveProperty("data.name", "Leon");
  });

  test("Fake token", async ({ request }) => {
    const response = await request.get("/api/users/profile", {
      headers: {
        cookie: "no_token",
      },
    });
    expect(response.status()).toBe(401);
  });

  test("No email", async ({ request }) => {
    const response = await request.get("/api/users/profile", {
      headers: {
        cookie: token,
      },
    });

    expect(response.status()).toBe(200);
    const data = await response.json();
    console.log(data);
    expect(data).not.toHaveProperty("email");
  });
});

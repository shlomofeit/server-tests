import assert from "node:assert";
import { test, describe, it } from "node:test";
import createUsersService from "../mocks/users.repository.js";
import mockUsersRepository from "../mocks/users.repository.js";
import mockUsers from "../mocks/users.repository.js";
import { ObjectId } from "mongodb";

describe("Users Service Test", () => {
  const usersService = createUsersService(mockUsersRepository);
  describe("create function test", () => {
    test("should create a user", async () => {
      const user = {
        testing: "11",
        username: "lol",
        password: 770,
        age: 29,
      };
      const result = await usersService.createUser(user);
      assert.doesNotThrow(new ObjectId(result));
      assert.deepStrictEqual(
        {
          username: "lol",
          password: 770,
          age: 29,
        },
        mockUsersRepository.create.arguments[0],
      );
    });
  });
});

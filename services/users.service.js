import usersRepository from "../repositories/users.repository.js";

function createUsersService(usersRepository) {
  export async function createUser(user) {
    let err;
    const { username, age, password } = user;
    if (!username || !age || !password) {
      err = new Error(`username, password and age required`);
      err.status = 400;
    } else if (age < 18) {
      err = new Error("user must be over 18");
      err.status = 422;
    } else {
      const exists = await usersRepository.findByUserName(username);
      if (exists) {
        err = new Error(`duplicate`);
        err.status = 409;
      }
    }
    if (err) throw err;

    const id = await usersRepository.createUser(user);

    return id;
  }
  return { createUser };
}

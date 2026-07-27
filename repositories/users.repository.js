import dbConnection from "../db.js";

const db = await dbConnection.getDbConnection();
const collection = db.collection("users");

async function find(filter) {
  const users = [];
  for await (const user of collection.find(filter)) {
    user.id = user._id.toString();
    delete user._id;
    users.push(user);
  }
}

async function findById(id) {
  const user = await collection.findOne(
    { _id: id },
    { projection: { _id: 0 } },
  );
  return { id, ...user };
}

async function findByUserName(username) {
  const user = await collection.findOne({ username });
  user.id = user._id.toString();
  delete user._id;
  return user;
}

async function createUser(user) {
  const result = await collection.insertOne(user);
  return result.insertId.toString();
}

export default { find, findById, findByUserName, createUser };

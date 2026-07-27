import { Db, MongoClient } from "mongodb";

let;
/**@type {MongoClient} */ (client, /**@type {Db}*/ db);

async function getDbConnection() {
  if (!db) {
    try {
      client = new MongoClient(process.env.MONG_URI);
      await client.connect();
      db = client.db(process.env.DB_NAME);
    } catch (error) {
      console.error(error.message);
    }
  }
  return db;
}

async function disconnect() {
  await client.close;
  client = null;
  db = null;
  console.log("mongo disconnedted...");
}

export default { getDbConnection, disconnect };

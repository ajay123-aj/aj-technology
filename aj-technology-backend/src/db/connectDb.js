const mongoose = require("mongoose");

let isConnected = false;

async function verifyDbAccess() {
  const db = mongoose.connection.db;
  if (!db) {
    throw new Error("No database handle after connect");
  }
  // Real read: fails fast if the server requires auth but the URI has no user/password.
  await db.collection("admins").findOne({}, { projection: { _id: 1 } });
}

async function connectDb(mongoUri) {
  if (!mongoUri) {
    console.error("[MongoDB] Not connected: MONGODB_URI is missing");
    throw new Error("MONGODB_URI is required");
  }

  if (isConnected) {
    const { host, name, readyState } = mongoose.connection;
    console.log(
      `[MongoDB] Already connected (host: ${host}, database: ${name}, readyState: ${readyState})`
    );
    return mongoose.connection;
  }

  console.log("[MongoDB] Connecting…");

  try {
    await mongoose.connect(mongoUri);
  } catch (error) {
    console.error("[MongoDB] Connection failed:", error.message);
    throw error;
  }

  try {
    await verifyDbAccess();
  } catch (error) {
    isConnected = false;
    await mongoose.disconnect().catch(() => {});
    console.error("[MongoDB] Cannot use database:", error.message);
    if (/requires authentication|not authorized|unauthor/i.test(String(error.message))) {
      console.error(
        "[MongoDB] Your server needs credentials. Example URI:\n" +
          "           mongodb://USERNAME:PASSWORD@127.0.0.1:27017/aj_technology?authSource=admin\n" +
          "           (URL-encode special characters in PASSWORD.)"
      );
    }
    throw error;
  }

  isConnected = true;
  const { host, name } = mongoose.connection;
  console.log(`[MongoDB] Connected successfully (host: ${host}, database: ${name})`);
  return mongoose.connection;
}

module.exports = {
  connectDb,
  mongoose,
};

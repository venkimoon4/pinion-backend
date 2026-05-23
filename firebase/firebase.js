var admin = require("firebase-admin");
const { MODE } = require("../config/env");

var serviceAccount = require("./firebase.dev.json");

if (MODE === "PRODUCTION") {
  serviceAccount = require("./firebase.json");
}

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

module.exports = admin;

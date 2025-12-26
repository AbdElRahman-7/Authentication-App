const authController = require("./controllers/authController");
console.log("authController:", authController);
console.log("register function:", authController.register);

if (typeof authController.register === "function") {
  console.log("SUCCESS: register is a function.");
} else {
  console.log("FAILURE: register is NOT a function.");
}

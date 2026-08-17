const express =  require("express");
const registerController = require("../controller/auth.controller");

const router = express.Router();

router.post("/register", registerController.register);
router.post("/login",registerController.login);
router.post("/logout", registerController.logout);


module.exports = router;

const express = require("express");

const router = express.Router();

const {
    getUsers,
    addUser
} = require("../controllers/userController");

const validateUser = require("../middleware/validation");

router.get("/", getUsers);

router.post("/", validateUser, addUser);

module.exports = router;
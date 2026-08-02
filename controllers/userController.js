const users = require("../models/userModel");

const getUsers = (req, res) => {

    res.status(200).json({
        success: true,
        users: users
    });

};

const addUser = (req, res) => {

    const { name, email, age } = req.body;

    const newUser = {
        id: users.length + 1,
        name,
        email,
        age
    };

    users.push(newUser);

    res.status(201).json({
        success: true,
        message: "User Added Successfully",
        user: newUser
    });

};

module.exports = {
    getUsers,
    addUser
};
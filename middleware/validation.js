const validateUser = (req, res, next) => {

    const { name, email, age } = req.body;

    if (!name || !email || !age) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    if (typeof age !== "number") {
        return res.status(400).json({
            success: false,
            message: "Age must be a number"
        });
    }

    next();
};

module.exports = validateUser;
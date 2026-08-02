const express = require("express");
const userRoutes = require("./routes/userRoutes");
const app = express();

app.use(express.json());

app.get("/" , (req,res) =>{
    res.json({
          message: "Welcome to the Backened API project" ,
          status: "Server Running Succesfully"
    });
});

app.use("/users", userRoutes);

app.use((req ,res) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found"
    });
});

const PORT = 3000;

app.listen(PORT ,() => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
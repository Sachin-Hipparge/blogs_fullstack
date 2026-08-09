const express = require("express");
const cors = require("cors");

const blogRoutes = require("./routes/blogRoutes");
const commentRoutes = require("./routes/commentRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static("public"));

app.use("/blogs", blogRoutes);
app.use("/comments", commentRoutes);

app.listen(3000, () => {
    console.log("Server Running on Port 3000");
});
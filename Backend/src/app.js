const express = require("express");
const cors = require("cors");
const authRoutes = require("./Routes/authRoutes");
const postRoutes = require("./Routes/postRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);

module.exports = app;
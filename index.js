const express = require("express");

const app = express();
app.use(express.json());

require("dotenv").config();

const port = process.env.PORT;
const connectDB = require("./config/db");
connectDB();

const users_routes = require("./routes/users_route");

app.use("/api/v1/user", users_routes);

app.get("/api/v1", (req, res) => {
  res.json({
    msg: "testApi",
  });
});

app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});

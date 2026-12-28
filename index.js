const express = require("express");

const app = express();
app.use(express.json());

require("dotenv").config();

const port = process.env.PORT;
const connectDB = require("./config/db");
connectDB();

const user_routes = require("./routes/users_route");
const auth_routes = require("./routes/auth_routes");
const product_routes = require("./routes/product_route");
const cart_routes = require("./routes/cart_routes");

app.use("/api/v1/user", user_routes);
app.use("/api/v1/auth", auth_routes);
app.use("/api/v1/product", product_routes);
app.use("/api/v1/cart", cart_routes);

app.get("/api/v1", (req, res) => {
  res.json({
    msg: "testApi",
  });
});

app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});

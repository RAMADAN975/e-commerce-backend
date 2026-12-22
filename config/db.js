const mongoose = require("mongoose");

const db = process.env.DB_URL;

const connectDB = () => {
  mongoose
    .connect(db)
    .then(() => console.log(`DB CONNECTED`))
    .catch((err) => {
      console.log(err.message);
      process.exit(1);
    });
};

module.exports = connectDB;

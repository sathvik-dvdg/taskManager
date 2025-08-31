const express = require("express");
const cors = require("cors");
const connectDB = require("./connect/connect.js");
require("dotenv").config();
const routes = require("./routes/routes");
const app = express();
const port = process.env.PORT;
app.use(cors());
app.use("/", routes);

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    app.listen(port, () => {
      console.log(`server is running on port ${port} `);
    });
  } catch (error) {
    console.log("db is not connected");
  }
};
start();

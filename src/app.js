require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();


app.use(cors());
app.use(express.json());

app.use("/uploads", express.static("uploads"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api", require("./routes/courseRoutes"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

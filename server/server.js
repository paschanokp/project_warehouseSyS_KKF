// import 
const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const { readdirSync } = require("fs");

// เรียกใช้งาน
const app = express();

// middleware
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

// ลูปเรียกใช้ router
readdirSync("./routes").map((c) => app.use("/api", require("./routes/" + c)));

// start server
app.listen(5001,()=> console.log('Server is running on port 5001'))
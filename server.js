require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors");
app.use(cors());
app.use(express.json());

const snippetRoutes = require("./routes/snippetsRoutes")

app.use("/",snippetRoutes);

let PORT = process.env.PORT || 9000;

app.listen(PORT, ()=>console.log("Listening......"));
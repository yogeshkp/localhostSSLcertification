import https from "https";
import fs from "fs";
import express from "express";

const app = express();
app.get("/", (req, res) => res.send("Hello HTTPS!"));

const options = {
  key: fs.readFileSync("./localhost.key"),
  cert: fs.readFileSync("./localhost.crt"),
};

https.createServer(options, app).listen(3000, () => {
  console.log("Server running at https://localhost:3000");
});

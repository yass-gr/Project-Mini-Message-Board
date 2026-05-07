import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import homeRouter from "./routes/index.js";
import newRouter from "./routes/new.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(homeRouter);
app.use("/new", newRouter);

app.listen(3000, () => {
  console.log("running ...");
});

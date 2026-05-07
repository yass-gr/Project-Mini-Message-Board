import express from "express";
import getMessages from "../controllers/getMessages.js";

const homeRouter = express.Router();

homeRouter.get("/", getMessages);

export default homeRouter;

import express from "express";
import addNewMessage from "../controllers/addNewMessage.js";
import getNewMessagesForm from "../controllers/getNewMessagesForm.js";

const newRouter = express.Router();

newRouter.get("/", getNewMessagesForm);

newRouter.post("/", addNewMessage);

export default newRouter;

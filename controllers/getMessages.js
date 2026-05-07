import messages from "../data/messages.js";

export default function getMessages(req, res) {
  res.render("index", { messages: messages });
}

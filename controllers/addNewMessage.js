import messages from "../data/messages.js";

export default function addNewMessage(req, res) {
  const user = req.body.user;
  const text = req.body.text;

  messages.push({ user: user, text: text, added: new Date() });

  res.redirect("/");
}

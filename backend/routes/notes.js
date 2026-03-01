const router = require("express").Router();
const auth = require("../middleware/auth");

let notes = [];

router.get("/", auth, (req, res) => {
  res.json(notes);
});

router.post("/", auth, (req, res) => {
  notes.push(req.body.note);
  res.json(notes);
});

module.exports = router;
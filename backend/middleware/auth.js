const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  const token = req.header("Authorization");
  if (!token) return res.status(401).json("Access Denied");

  const verified = jwt.verify(token, "secretkey");
  req.user = verified;
  next();
};
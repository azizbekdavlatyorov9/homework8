const jwt = require("jsonwebtoken");

const checkAdmin = (req, res, next) => {
  const authorization = req.headers.authorization;

  if (!authorization) {
    return res.status(401).json({ message: "Bearer token is required" });
  }

  const bearer = authorization.split(" ")[0];
  const token = authorization.split(" ")[1];

  if (bearer !== "Bearer" || !token) {
    return res.status(401).json({ message: "Bearer token is required" });
  }

  try {
    const decode = jwt.verify(token, process.env.SECRET_KEY);
    req.user = decode;

    if(req.user.role !== "admin"){
      return res.status(403).json({
        message:"You are not admin"
      })
    }

    next();
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

module.exports = checkAdmin;

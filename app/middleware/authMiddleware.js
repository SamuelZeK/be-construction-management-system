import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader.split(" ")[1];
  if (!authHeader) {
    console.log("authmiddleware 401", req.url);
    return res.status(401).json({ success: false, message: "Unauthenticated" });
  }
  try {
    const { id, role } = jwt.verify(token, process.env.JWT_SECRET);
    req.body || (req.body = {});
    req.body.userId = id;
    req.body.role = role;
    console.log("authmiddleware", req.url);
    next();
  } catch (error) {
    console.log("authmiddleware error", req.url);
    console.log(token);
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

export { authMiddleware };

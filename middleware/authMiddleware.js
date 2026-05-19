import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
  const authorization = req.headers.authorization;
  const token = authorization.split(" ")[1];
  if (!authHeader)
    return res.status(401).json({ success: false, message: "Unauthenticated" });
  try {
    const { id, role } = jwt.verify(token, process.env.JWT_SECRET);
    req.body.userId = id;
    next();
  } catch {
    res.json({ success: false, message: "Error" });
  }
};

export { authMiddleware };

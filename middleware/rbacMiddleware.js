import ROLES from "../config/roles.js";

function rbacMiddleware(resource, action) {
  const { role } = req.body;
  if (!ROLES[resource][action]) {
    return res.status(403).json({ success: false, message: "Unauthorized" });
  }
  return (req, res, next) => next();
}

export { rbacMiddleware };

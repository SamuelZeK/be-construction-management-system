import ROLES from "../config/roles.js";

function rbacMiddleware(resource, action) {
  return function (req, res, next) {
    const { role } = req.body;
    console.log("rbacMiddleware", role);
    if (!ROLES[role][resource] || !ROLES[role][resource][action]) {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }
    console.log("rbac", req.url);
    return next();
  };
}

export { rbacMiddleware };

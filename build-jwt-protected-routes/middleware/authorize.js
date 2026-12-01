export default function authorizeRole(role) {
  return (req, res, next) => {

    // Check whether user exists and role matches
    if (!req.user || req.user.role !== role) {
      return res.status(403).json({
        message: "Access denied"
      });
    }

    // Allow access
    next();
  };
}
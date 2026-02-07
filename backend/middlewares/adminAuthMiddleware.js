import jwt from "jsonwebtoken";

const adminAuth = async (req, res, next) => {
  try {
    const { token } = req.headers;

    if (!token) {
      return res.status(400).json({ message: "Not authorized, login again" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // console.log("DECODED TOKEN:", decoded);
    // console.log("ENV:", process.env.ADMIN_EMAIL, process.env.ADMIN_PASS);

    // decoded is a string!
    if (decoded !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASS) {
      return res.status(400).json({ message: "Not authorized, login again" });
    }

    next();
  } catch (error) {
    console.log(error.message);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

export default adminAuth;

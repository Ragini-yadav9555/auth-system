import jwt from "jsonwebtoken";

async function authMiddleware(req, res, next) {
  const token = req.cookies?.token;
  if (!token) {
    return res.status(400).send({
      success: false,
      message: "Token not found!!!",
    });
  }

  const userPayload = jwt.verify(token, process.env.JWT_SECRET_KEY);

  if (!userPayload) {
    return res.status(400).send({
      success: false,
      message: "Token not found!!!",
    });
  }

  req.user = userPayload;
  next();
}

export default authMiddleware;

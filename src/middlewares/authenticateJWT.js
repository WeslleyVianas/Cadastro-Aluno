import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
const authenticateJWT = (req, res, next) => {
  const authHeader = req.header("Authorization");
  let token;
  if (authHeader) {
    const parts = authHeader.split(" ");
    if (parts.length === 2) {
      token = parts[1];
    }
  }
  if (!token) {
    return res.status(401).json({ message: "Acesso negado. Token não fornecido." });
  }
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      if (err.name === "TokenExpiredError") {
        return res.status(401).json({ message: "Acesso negado. Token expirado." });
      } else {
        return res.status(403).json({ message: "Acesso negado. Token inválido." });
      }
    }
    req.user = user;
    next();
  });
};
export default authenticateJWT;
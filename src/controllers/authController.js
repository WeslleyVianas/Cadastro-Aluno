import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
const users = [];
class AuthController {
  static async register(req, res) {
    const { username, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    users.push({ username, password: hashed });
    return res.status(201).json({ message: "User registered" });
  }
  static async login(req, res) {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username);
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Login Incorreto!" });
    }
    const token = jwt.sign({ username:user.username }, process.env.JWT_SECRET, { expiresIn:"1h", algorithm:"HS256" });
    return res.status(200).json({ token });
  }
}
export default AuthController;
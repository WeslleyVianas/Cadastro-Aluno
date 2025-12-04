import rotasAlunos from "./alunosRoutes.js";
import AuthController from "../controllers/authController.js";
import authenticateJWT from "../middlewares/authenticateJWT.js";
const routes = (app) => {
  app.route("/").get((req, res) => res.status(200).send("Hello World!"));
  app.post("/register", AuthController.register);
  app.post("/login", AuthController.login);
  app.use(authenticateJWT);
  app.use(rotasAlunos);
};
export default routes;
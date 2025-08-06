import express from "express";
import { UserController } from "../controllers/user.controller";

const UserRouter = express.Router();

UserRouter.route("/login").post((req, res) => new UserController().login(req, res));
UserRouter.route("/register").post((req, res) => new UserController().register(req, res));
UserRouter.route("/change-password").put((req, res) => new UserController().changePassword(req, res));
UserRouter.route("/get-user/:username").get((req, res) => new UserController().getUser(req, res));
UserRouter.route("/update").put((req, res) => new UserController().updateUser(req, res));
UserRouter.route("/requests").get((req, res) => new UserController().getRequests(req, res));
UserRouter.route("").get((req, res) => new UserController().getUsers(req, res));
UserRouter.route("/number").get((req, res) => new UserController().getNumberOfUsers(req, res));

export default UserRouter;

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const user_controller_1 = require("../controllers/user.controller");
const UserRouter = express_1.default.Router();
UserRouter.route("/login").post((req, res) => new user_controller_1.UserController().login(req, res));
UserRouter.route("/register").post((req, res) => new user_controller_1.UserController().register(req, res));
UserRouter.route("/change-password").put((req, res) => new user_controller_1.UserController().changePassword(req, res));
UserRouter.route("/get-user/:username").get((req, res) => new user_controller_1.UserController().getUser(req, res));
UserRouter.route("/update").put((req, res) => new user_controller_1.UserController().updateUser(req, res));
UserRouter.route("/requests").get((req, res) => new user_controller_1.UserController().getRequests(req, res));
UserRouter.route("").get((req, res) => new user_controller_1.UserController().getUsers(req, res));
UserRouter.route("/number").get((req, res) => new user_controller_1.UserController().getNumberOfUsers(req, res));
exports.default = UserRouter;

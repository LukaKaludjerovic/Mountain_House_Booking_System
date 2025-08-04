"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const user_1 = __importDefault(require("../models/user"));
class UserController {
    constructor() {
        this.login = (req, res) => {
            let username = req.body.username;
            let password = req.body.password;
            user_1.default.findOne({ "username": username, "password": password })
                .then(user => {
                if (user) {
                    if (user.state == "active") {
                        res.json(user);
                    }
                    else {
                        res.status(401).json({ "error": "This account is pending approval" });
                    }
                }
                else {
                    res.status(401).json({ "error": "Wrong username or password" });
                }
            })
                .catch(error => res.status(500).json(error));
        };
    }
}
exports.UserController = UserController;

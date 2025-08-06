"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const user_1 = __importDefault(require("../models/user"));
const bcrypt_1 = __importDefault(require("bcrypt"));
class UserController {
    constructor() {
        this.login = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const username = req.body.username;
            const password = req.body.password;
            try {
                const user = yield user_1.default.findOne({ username: username });
                if (!user || !user.password) {
                    return res.status(401).json({ error: "Wrong username or password" });
                }
                const passwordMatch = yield bcrypt_1.default.compare(password, user.password);
                if (!passwordMatch) {
                    return res.status(401).json({ error: "Wrong username or password" });
                }
                if (user.state == "active") {
                    const safeUser = user.toObject();
                    delete safeUser.password;
                    return res.json(safeUser);
                }
                else if (user.state == "rejected") {
                    return res.status(401).json({ error: "This account has been rejected" });
                }
                else if (user.state == "deactivated") {
                    return res.status(401).json({ error: "This account has been deactivated" });
                }
                else {
                    return res.status(401).json({ error: "This account is pending approval" });
                }
            }
            catch (error) {
                return res.status(500).json(error);
            }
        });
        this.register = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const username = req.body.username;
            const email = req.body.email;
            try {
                const existingUsername = yield user_1.default.findOne({ username: username });
                if (existingUsername) {
                    if (existingUsername.state == "rejected") {
                        return res.status(403).json({ error: "This username has been rejected" });
                    }
                    return res.status(403).json({ error: "Account with this username already exists" });
                }
                const existingEmail = yield user_1.default.findOne({ email: email });
                if (existingEmail) {
                    if (existingEmail.state == "rejected") {
                        return res.status(403).json({ error: "This email has been rejected" });
                    }
                    return res.status(403).json({ error: "Account with this email already exists" });
                }
                const hashedPassword = yield bcrypt_1.default.hash(req.body.password, 10);
                const newUser = new user_1.default({
                    username: req.body.username,
                    password: hashedPassword,
                    type: req.body.type,
                    firstName: req.body.firstName,
                    lastName: req.body.lastName,
                    gender: req.body.gender,
                    address: req.body.address,
                    phone: req.body.phone,
                    email: req.body.email,
                    profilePhoto: req.body.profilePhoto,
                    creditCard: req.body.creditCard,
                    state: req.body.state
                });
                yield newUser.save();
                const safeUser = newUser.toObject();
                delete safeUser.password;
                return res.json(safeUser);
            }
            catch (error) {
                return res.status(500).json(error);
            }
        });
        this.changePassword = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const username = req.body.username;
            const oldPassword = req.body.oldPassword;
            const newPassword = req.body.newPassword;
            try {
                const user = yield user_1.default.findOne({ username: username });
                if (!user || !user.password) {
                    return res.status(401).json({ error: "Wrong username or password" });
                }
                const passwordMatch = yield bcrypt_1.default.compare(oldPassword, user.password);
                if (!passwordMatch) {
                    return res.status(401).json({ error: "Wrong username or password" });
                }
                if (user.state == "pending") {
                    return res.status(401).json({ error: "Password cannot be changed if account is pending approval" });
                }
                if (user.state == "rejected") {
                    return res.status(401).json({ error: "Password cannot be changed if account has been rejected" });
                }
                if (user.state == "deactivated") {
                    return res.status(401).json({ error: "Password cannot be changed if account has been deactivated" });
                }
                const hashedPassword = yield bcrypt_1.default.hash(newPassword, 10);
                user.password = hashedPassword;
                yield user.save();
                const safeUser = user.toObject();
                delete safeUser.password;
                return res.json(safeUser);
            }
            catch (error) {
                return res.status(500).json(error);
            }
        });
        this.getUser = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const username = req.params.username;
            try {
                const user = yield user_1.default.findOne({ username: username });
                if (!user) {
                    return res.status(404).json({ error: "User not found" });
                }
                else {
                    const safeUser = user.toObject();
                    delete safeUser.password;
                    return res.json(safeUser);
                }
            }
            catch (error) {
                return res.status(500).json(error);
            }
        });
        this.updateUser = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const username = req.body.username;
            try {
                const dbUser = yield user_1.default.findOneAndUpdate({ username: username }, {
                    firstName: req.body.firstName,
                    lastName: req.body.lastName,
                    type: req.body.type,
                    gender: req.body.gender,
                    address: req.body.address,
                    email: req.body.email,
                    phone: req.body.phone,
                    creditCard: req.body.creditCard,
                    profilePhoto: req.body.profilePhoto,
                    state: req.body.state
                }, { new: true });
                if (!dbUser) {
                    return res.status(404).json({ error: "User not found" });
                }
                const safeUser = dbUser.toObject();
                delete safeUser.password;
                return res.json(safeUser);
            }
            catch (error) {
                return res.status(500).json(error);
            }
        });
        this.getRequests = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const requests = yield user_1.default.find({ state: "pending" });
                return res.json(requests);
            }
            catch (error) {
                return res.status(500).json(error);
            }
        });
        this.getUsers = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const users = yield user_1.default.find({
                    state: { $in: ["active", "deactivated"] },
                    type: { $in: ["tourist", "owner"] }
                });
                return res.json(users);
            }
            catch (error) {
                return res.status(500).json(error);
            }
        });
        this.getNumberOfUsers = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const users = yield user_1.default.find({ state: "active" });
                const tourists = users.filter(u => u.type == "tourist").length;
                const owners = users.filter(u => u.type == "owner").length;
                const result = {
                    tourists: tourists,
                    owners: owners
                };
                return res.json(result);
            }
            catch (error) {
                return res.status(500).json(error);
            }
        });
    }
}
exports.UserController = UserController;
;

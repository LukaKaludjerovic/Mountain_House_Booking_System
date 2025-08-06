"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const house_controller_1 = require("../controllers/house.controller");
const HouseRouter = express_1.default.Router();
HouseRouter.route("/getHouses/:username").get((req, res) => new house_controller_1.HouseController().getHousesByUsername(req, res));
HouseRouter.route("/delete/:id").delete((req, res) => new house_controller_1.HouseController().deleteHouse(req, res));
HouseRouter.route("/update").put((req, res) => new house_controller_1.HouseController().updateHouse(req, res));
HouseRouter.route("/addHouse").post((req, res) => new house_controller_1.HouseController().addHouse(req, res));
HouseRouter.route("/getHouse/:id").get((req, res) => new house_controller_1.HouseController().getHouse(req, res));
HouseRouter.route("/getHouses").get((req, res) => new house_controller_1.HouseController().getHouses(req, res));
HouseRouter.route("/number").get((req, res) => new house_controller_1.HouseController().getNumberOfHouses(req, res));
exports.default = HouseRouter;

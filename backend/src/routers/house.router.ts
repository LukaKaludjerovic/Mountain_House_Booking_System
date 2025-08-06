import express from "express";
import { HouseController } from "../controllers/house.controller";

const HouseRouter = express.Router();

HouseRouter.route("/getHouses/:username").get((req, res) => new HouseController().getHousesByUsername(req, res));
HouseRouter.route("/delete/:id").delete((req, res) => new HouseController().deleteHouse(req, res));
HouseRouter.route("/update").put((req, res) => new HouseController().updateHouse(req, res));
HouseRouter.route("/addHouse").post((req, res) => new HouseController().addHouse(req, res));
HouseRouter.route("/getHouse/:id").get((req, res) => new HouseController().getHouse(req, res));
HouseRouter.route("/getHouses").get((req, res) => new HouseController().getHouses(req, res));
HouseRouter.route("/number").get((req, res) => new HouseController().getNumberOfHouses(req, res));

export default HouseRouter;

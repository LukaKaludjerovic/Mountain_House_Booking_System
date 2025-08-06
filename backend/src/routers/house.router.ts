import express from "express";
import { HouseController } from "../controllers/house.controller";

const HouseRouter = express.Router();

HouseRouter.route("/get-houses/:username").get((req, res) => new HouseController().getHousesByUsername(req, res));
HouseRouter.route("/delete/:id").delete((req, res) => new HouseController().deleteHouse(req, res));
HouseRouter.route("/update").put((req, res) => new HouseController().updateHouse(req, res));
HouseRouter.route("/addHouse").post((req, res) => new HouseController().addHouse(req, res));

export default HouseRouter;

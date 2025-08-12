"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const reservation_controller_1 = require("../controllers/reservation.controller");
const ReservationRouter = express_1.default.Router();
ReservationRouter.route("/create").post((req, res) => new reservation_controller_1.ReservationController().createReservation(req, res));
ReservationRouter.route("/getAllTourist/:username").get((req, res) => new reservation_controller_1.ReservationController().getAllTourist(req, res));
ReservationRouter.route("/getAllOwner/:username").get((req, res) => new reservation_controller_1.ReservationController().getAllOwner(req, res));
ReservationRouter.route("/cancel/:id").put((req, res) => new reservation_controller_1.ReservationController().cancelReservation(req, res));
ReservationRouter.route("/accept/:id").put((req, res) => new reservation_controller_1.ReservationController().acceptReservation(req, res));
ReservationRouter.route("/decline/:id").put((req, res) => new reservation_controller_1.ReservationController().declineReservation(req, res));
ReservationRouter.route("/number").get((req, res) => new reservation_controller_1.ReservationController().getNumber(req, res));
exports.default = ReservationRouter;

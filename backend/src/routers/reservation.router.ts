import express from "express";
import { ReservationController } from "../controllers/reservation.controller";

const ReservationRouter = express.Router();

ReservationRouter.route("/create").post((req, res) => new ReservationController().createReservation(req, res));
ReservationRouter.route("/getAllTourist/:username").get((req, res) => new ReservationController().getAllTourist(req, res));
ReservationRouter.route("/getAllOwner/:username").get((req, res) => new ReservationController().getAllOwner(req, res));
ReservationRouter.route("/cancel/:id").put((req, res) => new ReservationController().cancelReservation(req, res));
ReservationRouter.route("/accept/:id").put((req, res) => new ReservationController().acceptReservation(req, res));
ReservationRouter.route("/decline/:id").put((req, res) => new ReservationController().declineReservation(req, res));
ReservationRouter.route("/number").get((req, res) => new ReservationController().getNumber(req, res));

export default ReservationRouter;

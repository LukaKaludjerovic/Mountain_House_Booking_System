import express from "express";
import { ReservationController } from "../controllers/reservation.controller";

const ReservationRouter = express.Router();

ReservationRouter.route("/create").post((req, res) => new ReservationController().createReservation(req, res));
ReservationRouter.route("/getAll/:username").get((req, res) => new ReservationController().getAll(req, res));
ReservationRouter.route("/cancel/:id").put((req, res) => new ReservationController().cancelReservation(req, res));

export default ReservationRouter;

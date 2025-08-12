import express from "express";
import { ReservationController } from "../controllers/reservation.controller";

const ReservationRouter = express.Router();

ReservationRouter.route("/create").post((req, res) => new ReservationController().createReservation(req, res));

export default ReservationRouter;

import express from "express";
import Reservation from "../models/reservation";

export class ReservationController {
    createReservation = async (req: express.Request, res: express.Response) => {
        const houseId = req.body.houseId;
        const startDate = req.body.startDate;
        const endDate = req.body.endDate;
        const start = new Date(startDate);
        const end = new Date(endDate);

        try {
            const existingReservations = await Reservation.find({houseId: houseId, status: "active"});

            const conflicts = existingReservations.some(r => {
                const existingStart = new Date(r.startDate!);
                const existingEnd = new Date(r.endDate!);
                return start < existingEnd && end > existingStart;
            });

            if(conflicts){
                return res.status(403).json({error: "House is not available for selected dates"});
            }

            const newReservation = new Reservation({
                owner: req.body.owner,
                houseId: req.body.houseId,
                houseName: req.body.houseName,
                housePlace: req.body.housePlace,
                houseOwner: req.body.houseOwner,
                startDate: req.body.startDate,
                endDate: req.body.endDate,
                numberOfAdults: req.body.numberOfAdults,
                numberOfChildren: req.body.numberOfChildren,
                price: req.body.price,
                additionalRequests: req.body.additionalRequests,
                status: "created",
                reason: ""
            });

            const allReservations = await Reservation.find({});
            newReservation.id = (allReservations.length + 1).toString();

            await newReservation.save();
            return res.json(newReservation);
        } catch (error) {
            return res.status(500).json(error);
        }
    };

    getAllTourist = async (req: express.Request, res: express.Response) => {
        const username = req.params.username;

        try {
            const reservations = await Reservation.find({owner: username, status: {$in: ["created", "accepted"]}});

            return res.json(reservations);
        } catch (error) {
            return res.status(500).json(error);
        }
    };

    getAllOwner = async (req: express.Request, res: express.Response) => {
        const username = req.params.username;

        try {
            const reservations = await Reservation.find({houseOwner: username, status: {$in: ["created", "accepted"]}});

            return res.json(reservations);
        } catch (error) {
            return res.status(500).json(error);
        }
    };

    cancelReservation = async (req: express.Request, res: express.Response) => {
        const id = req.params.id;

        try {
            const updatedReservation = await Reservation.findOneAndUpdate(
                {id: id},
                {status: "cancelled"},
                {new: true}
            );

            return res.json(updatedReservation);
        } catch (error) {
            return res.status(500).json(error);
        }
    };

    acceptReservation = async (req: express.Request, res: express.Response) => {
        const id = req.params.id;

        try {
            const updatedReservation = await Reservation.findOneAndUpdate(
                {id: id},
                {status: "accepted"},
                {new: true}
            );

            return res.json(updatedReservation);
        } catch (error) {
            return res.status(500).json(error);
        }
    };

    declineReservation = async (req: express.Request, res: express.Response) => {
        const id = req.params.id;
        const reason = req.body.reason;

        try {
            const updatedReservation = await Reservation.findOneAndUpdate(
                {id: id},
                {
                    status: "declined",
                    reason: reason
                },
                {new: true}
            );

            return res.json(updatedReservation);
        } catch (error) {
            return res.status(500).json(error);
        }
    };
};
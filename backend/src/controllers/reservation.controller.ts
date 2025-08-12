import express from "express";
import Reservation from "../models/reservation";

export class ReservationController {
    createReservation = async (req: express.Request, res: express.Response) => {
        const house = req.body.house;
        const startDate = req.body.startDate;
        const endDate = req.body.endDate;
        const start = new Date(startDate);
        const end = new Date(endDate);

        try {
            const existingReservations = await Reservation.find({house: house});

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
                house: req.body.house,
                startDate: req.body.startDate,
                endDate: req.body.endDate,
                numberOfAdults: req.body.numberOfAdults,
                numberOfChildren: req.body.numberOfChildren,
                price: req.body.price,
                additionalRequests: req.body.additionalRequests,
                status: req.body.status
            });

            const allReservations = await Reservation.find({});
            newReservation.id = (allReservations.length + 1).toString();

            await newReservation.save();
            return res.json(newReservation);
        } catch (error) {
            return res.status(500).json(error);
        }
    };
};
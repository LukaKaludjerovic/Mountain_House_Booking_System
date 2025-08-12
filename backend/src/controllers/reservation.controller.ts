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
            const existingReservations = await Reservation.find({houseId: houseId, status: {$in: ["active", "created"]}});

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
                status: "created",
                reason: "",
                createdAt: new Date()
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
            const reservations = await Reservation.find({"house.owner": username, status: {$in: ["created", "accepted"]}});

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

    getNumber = async (req: express.Request, res: express.Response) => {
        const now = new Date();

        const last24h = new Date(now);
        last24h.setDate(last24h.getDate() - 1);

        const last7d = new Date(now);
        last7d.setDate(last7d.getDate() - 7);

        const last30d = new Date(now);
        last30d.setDate(last30d.getDate() - 30);

        try {
            const count24h = await Reservation.countDocuments({createdAt: {$gte: last24h}});
            const count7d = await Reservation.countDocuments({createdAt: {$gte: last7d}});
            const count30d = await Reservation.countDocuments({createdAt: {$gte: last30d}});
            
            const result = {
                reservations24Hours: count24h,
                reservations7Days: count7d,
                reservations30Days: count30d
            };

            return res.json(result);
        } catch (error) {
            return res.status(500).json(error);
        }
    }
};
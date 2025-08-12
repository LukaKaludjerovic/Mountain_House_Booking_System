"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReservationController = void 0;
const reservation_1 = __importDefault(require("../models/reservation"));
class ReservationController {
    constructor() {
        this.createReservation = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const houseId = req.body.houseId;
            const startDate = req.body.startDate;
            const endDate = req.body.endDate;
            const start = new Date(startDate);
            const end = new Date(endDate);
            try {
                const existingReservations = yield reservation_1.default.find({ houseId: houseId, status: { $in: ["active", "created"] } });
                const conflicts = existingReservations.some(r => {
                    const existingStart = new Date(r.startDate);
                    const existingEnd = new Date(r.endDate);
                    return start < existingEnd && end > existingStart;
                });
                if (conflicts) {
                    return res.status(403).json({ error: "House is not available for selected dates" });
                }
                const newReservation = new reservation_1.default({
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
                const allReservations = yield reservation_1.default.find({});
                newReservation.id = (allReservations.length + 1).toString();
                yield newReservation.save();
                return res.json(newReservation);
            }
            catch (error) {
                return res.status(500).json(error);
            }
        });
        this.getAllTourist = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const username = req.params.username;
            try {
                const reservations = yield reservation_1.default.find({ owner: username, status: { $in: ["created", "accepted"] } });
                return res.json(reservations);
            }
            catch (error) {
                return res.status(500).json(error);
            }
        });
        this.getAllOwner = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const username = req.params.username;
            try {
                const reservations = yield reservation_1.default.find({ "house.owner": username, status: { $in: ["created", "accepted"] } });
                return res.json(reservations);
            }
            catch (error) {
                return res.status(500).json(error);
            }
        });
        this.cancelReservation = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const id = req.params.id;
            try {
                const updatedReservation = yield reservation_1.default.findOneAndUpdate({ id: id }, { status: "cancelled" }, { new: true });
                return res.json(updatedReservation);
            }
            catch (error) {
                return res.status(500).json(error);
            }
        });
        this.acceptReservation = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const id = req.params.id;
            try {
                const updatedReservation = yield reservation_1.default.findOneAndUpdate({ id: id }, { status: "accepted" }, { new: true });
                return res.json(updatedReservation);
            }
            catch (error) {
                return res.status(500).json(error);
            }
        });
        this.declineReservation = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const id = req.params.id;
            const reason = req.body.reason;
            try {
                const updatedReservation = yield reservation_1.default.findOneAndUpdate({ id: id }, {
                    status: "declined",
                    reason: reason
                }, { new: true });
                return res.json(updatedReservation);
            }
            catch (error) {
                return res.status(500).json(error);
            }
        });
        this.getNumber = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const now = new Date();
            const last24h = new Date(now);
            last24h.setDate(last24h.getDate() - 1);
            const last7d = new Date(now);
            last7d.setDate(last7d.getDate() - 7);
            const last30d = new Date(now);
            last30d.setDate(last30d.getDate() - 30);
            try {
                const count24h = yield reservation_1.default.countDocuments({ createdAt: { $gte: last24h } });
                const count7d = yield reservation_1.default.countDocuments({ createdAt: { $gte: last7d } });
                const count30d = yield reservation_1.default.countDocuments({ createdAt: { $gte: last30d } });
                const result = {
                    reservations24Hours: count24h,
                    reservations7Days: count7d,
                    reservations30Days: count30d
                };
                return res.json(result);
            }
            catch (error) {
                return res.status(500).json(error);
            }
        });
    }
}
exports.ReservationController = ReservationController;
;

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const Schema = mongoose_1.default.Schema;
const Reservation = new Schema({
    id: { type: String },
    owner: { type: String },
    houseId: { type: String },
    houseName: { type: String },
    housePlace: { type: String },
    houseOwner: { type: String },
    startDate: { type: Date },
    endDate: { type: Date },
    numberOfAdults: { type: Number },
    numberOfChildren: { type: Number },
    price: { type: Number },
    additionalRequests: { type: String },
    status: { type: String },
    reason: { type: String }
}, { versionKey: false });
exports.default = mongoose_1.default.model("Reservation", Reservation, "reservations");

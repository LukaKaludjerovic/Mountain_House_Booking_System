import mongoose from "mongoose";

const Schema = mongoose.Schema;

const Reservation = new Schema({
    id: {type: String},
    owner: {type: String},
    houseId: {type: String},
    houseName: {type: String},
    housePlace: {type: String},
    houseOwner: {type: String},
    startDate: {type: Date},
    endDate: {type: Date},
    numberOfAdults: {type: Number},
    numberOfChildren: {type: Number},
    price: {type: Number},
    additionalRequests: {type: String},
    status: {type: String},
    reason: {type: String}
}, {versionKey: false});

export default mongoose.model("Reservation", Reservation, "reservations");
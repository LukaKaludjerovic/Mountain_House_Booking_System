"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const Schema = mongoose_1.default.Schema;
const House = new Schema({
    id: { type: String },
    owner: { type: String },
    name: { type: String },
    place: { type: String },
    facilities: { type: String },
    price: {
        summer: { type: String },
        winter: { type: String }
    },
    phone: { type: String },
    location: {
        latitude: { type: String },
        longitude: { type: String }
    },
    photos: { type: [String] }
}, { versionKey: false });
exports.default = mongoose_1.default.model("House", House, "houses");

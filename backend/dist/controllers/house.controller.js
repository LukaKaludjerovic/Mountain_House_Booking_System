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
exports.HouseController = void 0;
const house_1 = __importDefault(require("../models/house"));
class HouseController {
    constructor() {
        this.getHousesByUsername = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const username = req.params.username;
            try {
                const houses = yield house_1.default.find({ owner: username });
                return res.json(houses);
            }
            catch (error) {
                return res.status(500).json(error);
            }
        });
        this.deleteHouse = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const id = req.params.id;
            try {
                yield house_1.default.deleteOne({ id: id });
                return res.json({ message: "House deleted" });
            }
            catch (error) {
                return res.status(500).json(error);
            }
        });
        this.updateHouse = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const id = req.body.id;
            try {
                const dbHouse = yield house_1.default.findOneAndUpdate({ id: id }, {
                    owner: req.body.owner,
                    name: req.body.name,
                    place: req.body.place,
                    facilities: req.body.facilities,
                    price: req.body.price,
                    phone: req.body.phone,
                    location: req.body.location,
                    photos: req.body.photos
                }, { new: true });
                if (!dbHouse) {
                    return res.status(404).json({ error: "House not found" });
                }
                return res.json(dbHouse);
            }
            catch (error) {
                res.status(500).json(error);
            }
        });
        this.addHouse = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const owner = req.body.owner;
            const name = req.body.name;
            try {
                const existingHouse = yield house_1.default.findOne({ owner: owner, name: name });
                if (existingHouse) {
                    return res.status(404).json({ error: "You have already created house with the same name" });
                }
                const newHouse = new house_1.default({
                    owner: owner,
                    name: name,
                    place: req.body.place,
                    facilities: req.body.facilities,
                    price: req.body.price,
                    phone: req.body.phone,
                    location: req.body.location,
                    photos: req.body.photos
                });
                const allHouses = yield house_1.default.find({});
                newHouse.id = (allHouses.length + 1).toString();
                yield newHouse.save();
                return res.json(newHouse);
            }
            catch (error) {
                return res.status(500).json(error);
            }
        });
        this.getHouse = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const id = req.params.id;
            try {
                const house = yield house_1.default.findOne({ id: id });
                return res.json(house);
            }
            catch (error) {
                res.status(500).json(error);
            }
        });
        this.getHouses = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const houses = yield house_1.default.find({});
                return res.json(houses);
            }
            catch (error) {
                res.status(500).json(error);
            }
        });
        this.getNumberOfHouses = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const numberOfHouses = yield house_1.default.countDocuments({});
                return res.json(numberOfHouses);
            }
            catch (error) {
                res.status(500).json(error);
            }
        });
    }
}
exports.HouseController = HouseController;
;

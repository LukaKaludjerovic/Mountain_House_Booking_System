import express from "express";
import House from "../models/house";

export class HouseController {
    getHousesByUsername = async (req: express.Request, res: express.Response) => {
        const username = req.params.username;

        try {
            const houses = await House.find({owner: username});

            return res.json(houses);
        } catch (error) {
            return res.status(500).json(error);
        }
    };

    deleteHouse = async (req: express.Request, res: express.Response) => {
        const id = req.params.id;

        try {
            await House.deleteOne({id: id});

            return res.json({message: "House deleted"});
        } catch (error) {
            return res.status(500).json(error);
        }
    };

    updateHouse = async (req: express.Request, res: express.Response) => {
        const id = req.body.id;

        try {
            const dbHouse = await House.findOneAndUpdate(
                {id: id},
                {
                    owner: req.body.owner,
                    name: req.body.name,
                    place: req.body.place,
                    facilities: req.body.facilities,
                    price: req.body.price,
                    phone: req.body.phone,
                    location: req.body.location,
                    photos: req.body.photos
                },
                {new: true}
            );
            if(!dbHouse){
                return res.status(404).json({error: "House not found"});
            }

            return res.json(dbHouse);
        } catch (error) {
            res.status(500).json(error);
        }
    };

    addHouse = async (req: express.Request, res: express.Response) => {
        const owner = req.body.owner;
        const name = req.body.name;

        try {
            const existingHouse = await House.findOne({owner: owner, name: name});
            if(existingHouse){
                return res.status(404).json({error: "You have already created house with the same name"});
            }

            const newHouse = new House({
                owner: owner,
                name: name,
                place: req.body.place,
                facilities: req.body.facilities,
                price: req.body.price,
                phone: req.body.phone,
                location: req.body.location,
                photos: req.body.photos
            });

            const allHouses = await House.find({});
            newHouse.id = (allHouses.length + 1).toString();

            await newHouse.save();
            return res.json(newHouse);
        } catch (error) {
            return res.status(500).json(error);
        }
    };

    getHouse = async (req: express.Request, res: express.Response) => {
        const id = req.params.id;

        try {
            const house = await House.findOne({id: id});

            return res.json(house);
        } catch (error) {
            res.status(500).json(error);
        }
    };

    getHouses = async (req: express.Request, res: express.Response) => {
        try {
            const houses = await House.find({});

            return res.json(houses);
        } catch (error) {
            res.status(500).json(error);
        }
    };

    getNumberOfHouses = async (req: express.Request, res: express.Response) => {
        try {
            const numberOfHouses = await House.countDocuments({});

            return res.json(numberOfHouses);
        } catch (error) {
            res.status(500).json(error);
        }
    };
};
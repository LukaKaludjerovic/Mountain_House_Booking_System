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
};
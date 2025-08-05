import express from "express";
import User from "../models/user";
import bcrypt from "bcrypt";

export class UserController {
    login = async (req: express.Request, res: express.Response) => {
        let username = req.body.username;
        let password = req.body.password;

        try {
            const user = await User.findOne({"username": username});
            if(!user || !user.password){
                return res.status(401).json({"error": "Wrong username or password"});
            }

            const passwordMatch = await bcrypt.compare(password, user.password);
            if(!passwordMatch){
                return res.status(401).json({ error: "Wrong username or password" });
            }

            if(user.state == "active"){
                const safeUser = user.toObject();
                delete safeUser.password;
                delete safeUser.creditCard;
                return res.json(safeUser);
            }
            else{
                return res.status(401).json({"error": "This account is pending approval"});
            }
        } catch (error) {
            return res.status(500).json(error);
        }
    };

    register = async (req: express.Request, res: express.Response) => {
        let username = req.body.username;
        let email = req.body.email;

        try{
            const existingUsername = await User.findOne({"username": username});
            if(existingUsername){
                return res.status(403).json({"error": "Account with this username already exists"});
            }
            
            const existingEmail = await User.findOne({"email": email});
            if(existingEmail){
                return res.status(403).json({"error": "Account with this email already exists"});
            }

            const hashedPassword = await bcrypt.hash(req.body.password, 10);
            
            let newUser = new User({
                username: req.body.username,
                password: hashedPassword,
                type: req.body.type,
                firstName: req.body.firstName,
                lastName: req.body.lastName,
                gender: req.body.gender,
                address: req.body.address,
                phone: req.body.phone,
                email: req.body.email,
                creditCard: req.body.creditCard,
                state: req.body.state
            });

            await newUser.save();
            const safeUser = newUser.toObject();
            delete safeUser.password;
            delete safeUser.creditCard;
            return res.json(safeUser);
        } catch (error) {
            return res.status(500).json(error);
        }
    };

    changePassword = async (req: express.Request, res: express.Response) => {
        let username = req.body.username;
        let oldPassword = req.body.oldPassword;
        let newPassword = req.body.newPassword;

        try {
            const user = await User.findOne({"username": username});
            if(!user || !user.password){
                return res.status(401).json({"error": "Wrong username or password"});
            }

            const passwordMatch = await bcrypt.compare(oldPassword, user.password);
            if(!passwordMatch){
                return res.status(401).json({ error: "Wrong username or password" });
            }

            const hashedPassword = await bcrypt.hash(newPassword, 10);

            user.password = hashedPassword;
            await user.save();
            const safeUser = user.toObject();
            delete safeUser.password;
            delete safeUser.creditCard;
            return res.json(safeUser);
        } catch (error) {
            return res.status(500).json(error);
        }
    };
};
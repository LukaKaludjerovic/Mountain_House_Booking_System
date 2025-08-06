import express from "express";
import User from "../models/user";
import bcrypt from "bcrypt";

export class UserController {
    login = async (req: express.Request, res: express.Response) => {
        const username = req.body.username;
        const password = req.body.password;

        try {
            const user = await User.findOne({username: username});
            if(!user || !user.password){
                return res.status(401).json({error: "Wrong username or password"});
            }

            const passwordMatch = await bcrypt.compare(password, user.password);
            if(!passwordMatch){
                return res.status(401).json({error: "Wrong username or password"});
            }

            if(user.state == "active"){
                const safeUser = user.toObject();
                delete safeUser.password;
                return res.json(safeUser);
            }
            else if(user.state == "rejected"){
                return res.status(401).json({error: "This account has been rejected"});
            }
            else if(user.state == "deactivated"){
                return res.status(401).json({error: "This account has been deactivated"});
            }
            else{
                return res.status(401).json({error: "This account is pending approval"});
            }
        } catch (error) {
            return res.status(500).json(error);
        }
    };

    register = async (req: express.Request, res: express.Response) => {
        const username = req.body.username;
        const email = req.body.email;

        try{
            const existingUsername = await User.findOne({username: username});
            if(existingUsername){
                if(existingUsername.state == "rejected"){
                    return res.status(403).json({error: "This username has been rejected"});
                }
                return res.status(403).json({error: "Account with this username already exists"});
            }
            
            const existingEmail = await User.findOne({email: email});
            if(existingEmail){
                if(existingEmail.state == "rejected"){
                    return res.status(403).json({error: "This email has been rejected"});
                }
                return res.status(403).json({error: "Account with this email already exists"});
            }

            const hashedPassword = await bcrypt.hash(req.body.password, 10);
            
            const newUser = new User({
                username: req.body.username,
                password: hashedPassword,
                type: req.body.type,
                firstName: req.body.firstName,
                lastName: req.body.lastName,
                gender: req.body.gender,
                address: req.body.address,
                phone: req.body.phone,
                email: req.body.email,
                profilePhoto: req.body.profilePhoto,
                creditCard: req.body.creditCard,
                state: req.body.state
            });

            await newUser.save();
            const safeUser = newUser.toObject();
            delete safeUser.password;
            return res.json(safeUser);
        } catch (error) {
            return res.status(500).json(error);
        }
    };

    changePassword = async (req: express.Request, res: express.Response) => {
        const username = req.body.username;
        const oldPassword = req.body.oldPassword;
        const newPassword = req.body.newPassword;

        try {
            const user = await User.findOne({username: username});
            if(!user || !user.password){
                return res.status(401).json({error: "Wrong username or password"});
            }

            const passwordMatch = await bcrypt.compare(oldPassword, user.password);
            if(!passwordMatch){
                return res.status(401).json({error: "Wrong username or password"});
            }

            if(user.state == "pending"){
                return res.status(401).json({error: "Password cannot be changed if account is pending approval"});
            }
            if(user.state == "rejected"){
                return res.status(401).json({error: "Password cannot be changed if account has been rejected"});
            }
            if(user.state == "deactivated"){
                return res.status(401).json({error: "Password cannot be changed if account has been deactivated"});
            }

            const hashedPassword = await bcrypt.hash(newPassword, 10);

            user.password = hashedPassword;
            await user.save();
            const safeUser = user.toObject();
            delete safeUser.password;
            return res.json(safeUser);
        } catch (error) {
            return res.status(500).json(error);
        }
    };

    getUser = async (req: express.Request, res: express.Response) => {
        const username = req.params.username;

        try {
            const user = await User.findOne({username: username});

            if(!user){
                return res.status(404).json({error: "User not found"});
            }
            else{
                const safeUser = user.toObject();
                delete safeUser.password;
                return res.json(safeUser);
            }
        } catch (error) {
            return res.status(500).json(error);
        }
    };

    updateUser = async (req: express.Request, res: express.Response) => {
        const username = req.body.username;

        try {
            const dbUser = await User.findOneAndUpdate(
                {username: username}, 
                {
                    firstName: req.body.firstName,
                    lastName: req.body.lastName,
                    type: req.body.type,
                    gender: req.body.gender,
                    address: req.body.address,
                    email: req.body.email,
                    phone: req.body.phone,
                    creditCard: req.body.creditCard,
                    profilePhoto: req.body.profilePhoto,
                    state: req.body.state
                },
                {new: true}
            )
            if(!dbUser){
                return res.status(404).json({error: "User not found"});
            }

            const safeUser = dbUser.toObject();
            delete safeUser.password;
            return res.json(safeUser);
        } catch (error) {
            return res.status(500).json(error);
        }
    };

    getRequests = async (req: express.Request, res: express.Response) => {
        try {
            const requests = await User.find({state: "pending"});

            return res.json(requests);
        } catch (error) {
            return res.status(500).json(error);
        }
    };

    getUsers = async (req: express.Request, res: express.Response) => {
        try {
            const users = await User.find({
                state: {$in: ["active", "deactivated"]}, 
                type: {$in: ["tourist", "owner"]}
            });

            return res.json(users);
        } catch (error) {
            return res.status(500).json(error);
        }
    };

    getNumberOfUsers = async (req: express.Request, res: express.Response) => {
        try {
            const users = await User.find({state: "active"});

            const tourists = users.filter(u => u.type == "tourist").length;
            const owners = users.filter(u => u.type == "owner").length;

            const result = {
                tourists: tourists,
                owners: owners
            };

            return res.json(result);
        } catch (error) {
            return res.status(500).json(error);
        }
    };
};
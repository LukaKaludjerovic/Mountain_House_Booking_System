import express from "express";
import User from "../models/user";

export class UserController {
    login = (req: express.Request, res: express.Response) => {
        let username = req.body.username;
        let password = req.body.password;

        User.findOne({"username": username, "password": password})
            .then(user => {
                if(user){
                    if(user.state == "active"){
                        res.json(user);
                    }
                    else{
                        res.status(401).json({"error": "This account is pending approval"});
                    }
                }
                else{
                    res.status(401).json({"error": "Wrong username or password"});
                }
            })
            .catch(error => res.status(500).json(error));
    }
}
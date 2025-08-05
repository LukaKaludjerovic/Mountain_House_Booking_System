import mongoose from "mongoose";

const Schema = mongoose.Schema;

const User = new Schema({
    username: {type: String},
    password: {type: String},
    type: {type: String},
    firstName: {type: String},
    lastName: {type: String},
    gender: {type: String},
    address: {type: String},
    phone: {type: String},
    email: {type: String},
    profilePhoto: {type: String},
    creditCard: {type: String},
    state: {type: String}
}, {versionKey: false});

export default mongoose.model("User", User, "users");

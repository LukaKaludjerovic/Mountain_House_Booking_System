import mongoose from "mongoose";

const Schema = mongoose.Schema;

const House = new Schema({
    id: {type: String},
    owner: {type: String},
    name: {type: String}, 
    place: {type: String},
    facilities: {type: String},
    price: {
        summer: {type: String},
        winter: {type: String}
    }, 
    phone: {type: String},
    location: {
        latitude: {type: String},
        longitude: {type: String}
    },
    photos: {type: [String]}
}, {versionKey: false});

export default mongoose.model("House", House, "houses");

export class House {
    id: string = "";
    owner: string = "";
    name: string = "";
    place: string = "";
    facilities: string = "";
    price: {summer: string, winter: string} = {
        summer: "",
        winter: ""
    };
    phone: string = "";
    location: {latitude: string, longitude: string} = {
        latitude: "",
        longitude: ""
    };
    photos: string[] = [];
}
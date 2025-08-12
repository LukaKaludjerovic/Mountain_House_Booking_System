export class Reservation {
    id: string = "";
    owner: string = "";
    house: {id: string, name: string, place: string, owner: string} = {
        id: "",
        name: "",
        place: "",
        owner: ""
    };
    startDate: Date = new Date();
    endDate: Date = new Date();
    numberOfAdults: number = 0;
    numberOfChildren: number = 0;
    price: number = 0;
    additionalRequests: string = "";
    status: string = "";
    reason: string = "";
    createdAt: Date = new Date();
};
export class Reservation {
    id: string = "";
    owner: string = "";
    houseId: string = "";
    houseName: string = "";
    housePlace: string = "";
    houseOwner: string = "";
    startDate: Date = new Date();
    endDate: Date = new Date();
    numberOfAdults: number = 0;
    numberOfChildren: number = 0;
    price: number = 0;
    additionalRequests: string = "";
    status: string = "";
    reason: string = "";
};
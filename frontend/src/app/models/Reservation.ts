export class Reservation {
    id: string = "";
    owner: string = "";
    house: string = "";
    startDate: Date = new Date();
    endDate: Date = new Date();
    numberOfAdults: number = 0;
    numberOfChildren: number = 0;
    price: number = 0;
    additionalRequests: string = "";
    status: string = "";
};
import express from "express";
import cors from "cors"
import mongoose from "mongoose";
import UserRouter from "./routers/user.router";
import HouseRouter from "./routers/house.router";
import ReservationRouter from "./routers/reservation.router";

const app = express();
app.use(cors());
app.use(express.json({limit: "10mb"}));

mongoose.connect("mongodb://127.0.0.1:27017/mountainhouse");
const connection = mongoose.connection;
connection.once("open", () => console.log("DB connection OK"));

const router = express.Router();
router.use("/users", UserRouter);
router.use("/houses", HouseRouter);
router.use("/reservations", ReservationRouter);

app.use("/", router);
app.listen(4000, () => console.log("Server is running on port 4000..."));
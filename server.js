import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import logger from "./middleware/logger.js";
import connectToDB from "./config/db.js";
import userRouter from "./routes/userRoute.js";
// import

dotenv.config();

connectToDB();

const PORT = process.env.PORT || 8080;

const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use(logger);
app.use(userRouter);

app.get("/", (req, res) => res.send("API working"));

app.get("/healthz", (req, res) => res.sendStatus(200));

app.listen(PORT, () => console.log(`Listening on port ${PORT}`));

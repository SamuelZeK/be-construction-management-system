import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectToDB } from "./config/db";
// import

dotenv.config();

connectToDB();

const PORT = process.env.PORT || 8080;

const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => res.send("API working"));

app.get("/healthz", (req, res) => res.sendStatus(200));

app.listen(port, () => console.log(`Listening on port ${port}`));

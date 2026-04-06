const express = require("express");
const cors = require("cors");

const port = process.env.PORT || 8080;

const app = express();

app.use(cors());

app.get("/", (req, res) => res.send("Hello"));

app.get("/healthz", (req, res) => res.sendStatus(200));

app.listen(port, () => console.log(`Listening on port ${port}`));

const express = require('express')
const app = express()

const motorcycles = require("./motorcycle data.json");

app.get("/api", (req, res) => {
    res.json(motorcycles)
})

app.listen(5000)

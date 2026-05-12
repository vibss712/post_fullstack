const express = require('express');
require("dotenv").config();
const multer = require('multer');

const app = express();
app.use(express.json());   //middleware for express to understand raw data format 

const upload = multer({ storage: multer.memoryStorage()})          //// we need a middle ware to undersatnd form data format

app.post("/create-post", upload.single("image"), async (req, res) => {

    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    res.status(200).json({
        body: req.body,
        file: req.file
    });
});                                                             //"image"  is the key of form data
module.exports = app;                                           

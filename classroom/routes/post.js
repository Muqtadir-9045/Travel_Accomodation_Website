// Day 48 - 03 : Restructuring Listings
//Day 48 - 04 : Restructuring Reviews

const express = require("express");
const router = express.Router();

//Index  
router.get("/" , (req , res) => {
    res.send("GET for posts");
});

//Show  
router.get("/:id" , (req , res) => {
    res.send("GET for post id");
});

//POST  
router.post("/" , (req , res) => {
    res.send("POST for post");
});

//Delete  
router.delete("/:id" , (req , res) => {
    res.send("Delete for post id");
});

module.exports = router;  
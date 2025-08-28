//Day 41 : 02 Listing Model  
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
    title : {
        type : String,
        required : true,
    },
    description : String,
    image : {
        url : String,
        filename : String,
    },
    price : Number,
    location : String,
    country : String,
    reviews : [
        {
            type : Schema.Types.ObjectId,
            ref : "Review",
        },
    ],
    
    owner : {
        type : Schema.Types.ObjectId,
        ref : "User",
    },
    //For above one : Day 51 - 06 : Listing Owner 
});

listingSchema.post("findOneAndDelete" , async (listing) => {
    if (listing) {
        await Review.deleteMany({ _id : { $in : listing.reviews } });
    }
});
//For above one from 37 to 41 line : When a listing is deleted, this code also deletes all its related reviews from the Review collection.
//For above one : If i Delete Listings , like particular title : Mumbai Darshan , then Mumbai Darshan All Review must be deleted 

const Listing = mongoose.model("Listing" , listingSchema);
module.exports = Listing;
//Day 48 - 02 : Using Express Router 

const express = require("express");
const router = express.Router({ mergeParams : true });
//" mergeParams : true  →. Allows access to :id (listing ID) from the parent route /listings/:id/reviews ;
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
// const Review = require("../models/review.js");
// const Listing = require("../models/listing.js");
const { isLoggedIn , isReviewAuthor } = require("../middleware.js");

const reviewController = require("../controllers/reviews.js");

//Day 46 - 05 : Create Review  From line 121 to 138 
//Post Reviews Route 
router.post(
    "/" , 
    isLoggedIn , 
    wrapAsync(reviewController.createReview)
);
//For Above Code : Day 52 - 03 MVC For Reviews_Users
//Explanation is on listing.js (Routes) File : (C:\MajorProject\routes\listing.js)

//Day 47 - 09 : Deleting Reviews 
//Delete Review Route 
router.delete(
    "/:reviewId",
    isLoggedIn , 
    isReviewAuthor ,
    //For above sigle line : Day 51 - 10 : Authorization for review part 2 
    wrapAsync(reviewController.destroyReview)
);
//For Above Code : Day 52 - 03 MVC For Reviews_Users
//Explanation is on listing.js (Routes) File : (C:\MajorProject\routes\listing.js)

module.exports = router;





    
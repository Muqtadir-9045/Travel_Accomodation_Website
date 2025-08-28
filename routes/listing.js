//Day 48 - 01 : Express Router 
const express = require("express");
const router = express.Router();
//for above one : If you define const router = express.Router();  then you can use router.get(...), router.post(...), etc.
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Listing = require("../models/listing.js");
const {isLoggedIn , isOwner } = require("../middleware.js");

const listingController = require("../controllers/listings.js")
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

//Show All Listings 
//Index Route 
// IMP  ➡️➡️ ✅ router.get("/" , wrapAsync(listingController.index));
//For above one : Day 52 - 01 , 02 , 03 : MVC 
// When a request is made to localhost:8080/listings (the route "/"), the index function inside listingController runs.
// In listingController (which is the controllers/listings.js file), the index function fetches all listings using the Listing model from models/listing.js.
// After fetching, it renders the "listings/index" page with all the listings.

// Jab koi user "/" route par request bhejta hai, jaise localhost:8080/listings, 
// to ye index function (jo listingController me hai) wo run hota hai aur saari listings screen par dikhata hai.
// wrapAsync ka kaam hai ki agar koi error aaye to use pakad kar app ko crash hone se bachaye.


//(Previous One)
//Wrap Async : Day 45 - 04 
//Index Route 
// router.get("/" , wrapAsync(async (req,res) => {
//     const allListings = await Listing.find({});
//     res.render("listings/index", { allListings }); 
// })); 

//index route for above one : 
//localhost:8080/listings per maine kuch extra add kiya jaise ke localhost:8080/listings/random , to wrapAsync error ko handle karega , aur users ko 
//error me dikhega : Cast to ObjectId failed for value "random" (type string) at path "_id" for model "Listing" 
   




// router.get("/" , wrapAsync(listingController.index));
// router.post(
//     "/" , 
//     isLoggedIn ,
//     wrapAsync(listingController.createListing)
// );

// Instead ,, use router.route() like this:

// IMP Below ➡️➡️ ✅ 
router
.route("/")
.get(wrapAsync(listingController.index))
.post(
    isLoggedIn,
    upload.single("listing[image]"), 
    // For above : This line handles the image upload using multer
    //Day 52 : 10 Save link in MongoDB 

    wrapAsync(listingController.createListing)
);
//  Use router.route() to avoid repeating the same path (like "/") again and again
//  It makes code cleaner by grouping GET, POST, UPDATE , DELETE etc. methods under one route
//If request is ("/") GET :  localhost:8080/listings  then run : (wrapAsync(listingController.index))    (listingController.index) {Explanation is on IMP (Above )}
//If request is ("/") post : localhost:8080/listings then run : .post(isLoggedIn,wrapAsync(listingController.createListing));
// For above One : Day 52 - 04 : Router.route 




//New Routex` 
router.get("/new" , isLoggedIn , listingController.renderNewForm );
//For Above Explanation Code is : middleware.js file refer
//Day 51 - 01 : Connecting Login Route



router
.route("/:id")
.get(wrapAsync(listingController.showListing))
.put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    wrapAsync(listingController.updateListing)
)
.delete(isLoggedIn , isOwner , wrapAsync(listingController.destroyListing));
// For above One router : Day 52 - 04 : Router.route 


//Edit Route 
router.get(
    "/:id/edit" ,
    isLoggedIn ,
    isOwner , 
    wrapAsync(listingController.renderEditFrom)
);
//For Above : Day 52 - 02 MVC For Listings
//edit route 
//Edit from per maine , price me number ki jagah string add kiya , to error handle karenge using wrapAsync 
//aur users ko  ye error dikhega : Listing validation failed: price: Cast to Number failed for value "kncf" (type string) at path "price"

module.exports = router;
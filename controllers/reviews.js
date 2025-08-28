const Listing = require("../models/listing");
const Review = require("../models/review");

module.exports.createReview = async(req , res) => {
    let listing = await Listing.findById(req.params.id);
    ////for above : This line finds the listing in the database using the ID from the URL (req.params.id).

    let newReview = new Review(req.body.review);
    ////for above : This line creates a new review object using the data sent from the form (req.body.review).

    newReview.author = req.user._id;
    //Day 51 - 09 above single line : Authorization for review part 1 
    //Explanation is on ending 

    // console.log(newReview);
    listing.reviews.push(newReview);
    ////for above : This line adds the new review to the reviews array of the listing.

    await newReview.save();
    await listing.save();
    req.flash("success" , "New Review Created!");
    res.redirect(`/listings/${listing._id}`);
    ////for above : After saving, the user is redirected back to the listing's page 
};

//For above code explanation 
// newReview.author = req.user._id;
//not undertsnad properly : 
// When a user creates a new review, we assign the review’s author field.  
// The logged-in user is available as `req.user` thanks to Passport.js.  
// `req.user._id` is the unique identifier of the logged-in user.  
// By doing this, we store who wrote the review in the database.  
// This allows us to show the review’s author on the page later.  
// It also helps control who can edit or delete the review.






module.exports.destroyReview = async (req , res) => {
        ////for above one : Wraps the async function to automatically catch and pass errors.

        let { id , reviewId } = req.params;
        ////for above one : Extracts (listing ID) and reviewId from the URL parameters.

        await Listing.findByIdAndUpdate(id , {$pull : {reviews : reviewId}});
       ////for above one : Uses MongoDB's $pull operator to remove the reviewId from the reviews array inside the listing document.
       
        await Review.findByIdAndDelete(reviewId);
        ////for above one : Deletes the review document from the Review collection using its ID.

        req.flash("success" , "New Review Deleted!");
        res.redirect(`/listings/${id}`);
        ////for above one : Redirects the user back to the listing’s detail page after deletion.
    }


    
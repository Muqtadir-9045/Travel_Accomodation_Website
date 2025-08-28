const Listing = require("./models/listing");
const Review = require("./models/review"); 

module.exports.isLoggedIn = (req , res, next) => {
    if(!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;        
        req.flash("error" , "you must be logged in to create listing");
        return res.redirect("/login");
    }
    next();
}
//for above one : Day 51 - 05 : post-Login page 




module.exports.saveRedirectUrl = (req , res , next) => {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};




module.exports.isOwner = async ( req , res , next ) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);
    if (!listing.owner.equals(res.locals.currUser._id)) {
        req.flash("error" , "You are not the owner of this listing");
        return res.redirect(`/listings/${id}`);
    }

    next();
};

//for above one : Day 51 - 08 : Authorization for listings 
// isOwner its middleware:
// Checks if the logged-in user owns the listing they're trying to edit or delete.
// Gets listing ID from URL, fetches listing from database, and compares listing.owner with current user ID.
// If user is NOT owner, show error and redirect back to listing page.
// If user IS owner, allow the request to proceed.




    

module.exports.isReviewAuthor = async ( req , res , next ) => {
    let { id , reviewId } = req.params;
    let review = await Review.findById(reviewId);
    if (!review.author.equals(res.locals.currUser._id)) {
        req.flash("error" , "You are not the author of this review");
        return res.redirect(`/listings/${id}`);
    }
    next();
};

//for above one : Day 51 - 10 : Authorization for review part 2 

// isReviewAuthor middleware:
// Checks if the logged-in user is the author of the review they're trying to edit/delete.
// Gets listing ID and review ID from URL, fetches review, and compares review.author with current user ID.
// If user is NOT the author, show error and redirect back to listing page.
// If user IS the author, allow the request to proceed.








//request ke under jo humare user ki information store hoti hai , wo req ko use karenge 
//phir , Passport automatically , request object ke under , user ki information store karwata hai 

// Summary:
// A user tries to access a page (e.g., /listings/new).

// Express calls the isLoggedIn middleware first.

// Middleware checks if the user is authenticated.

// If NOT authenticated:
//  - The URL they tried to access is saved in req.session.redirectUrl.
//  - An error flash message is set.
//  - The user is redirected to the /login page and middleware chain stops here.
//  - After successful login, user will be redirected back to the originally requested page (e.g., /listings/new).

// If authenticated:
//  - Middleware calls next() to proceed to the next handler.
//  - User can access the requested page (e.g., the "Add New Listing" page).

// Later, after login, saveRedirectUrl middleware runs.

// It checks if req.session.redirectUrl exists.

// If yes, it copies that URL to res.locals.redirectUrl (for use in the login handler).

// Middleware calls next() to continue to the login handler.

// After login is successful:
//  - The login handler reads res.locals.redirectUrl.
//  - If redirectUrl exists, user is redirected to that URL (e.g., /listings/new).
//  - Otherwise, user is redirected to a default page (e.g., /listings).

// This process ensures a smooth user flow:
// 1. Non-logged-in users trying to add listings get redirected to login.
// 2. After login, they return to the "Add New Listing" page they originally wanted.
// 3. Logged-in users accessing /listings see all listings without interruption.




//Full Above Code Explanation is Below


//module.exports.isLoggedIn = (req , res, next) => {
        //if(!req.isAuthenticated()) {
       // req.flash("error" , "you must be logged in to create listing");
        //return res.redirect("/login");
    //}
    // for above one : req is the request object that holds all information about the current request from the user.
    // It contains the logged-in user's details (like username, email, ID) attached to the request.
     // Check if the user is not authenticated so, set an error flash message telling them they must be logged in to create a listing, 
    // redirect them to the login page
    //next();
//}




// console.log(req.path,     ".." , req.originalUrl);
//for above one :  /new   ..    /listings/new
// Logs the current request path and the full original URL including query parameters





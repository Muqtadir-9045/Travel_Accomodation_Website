if(process.env.NODE_ENV != "production") {
    require("dotenv").config();
}

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");

const User = require("./models/user.js");
const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";                                                           
main()
.then(() => {
    console.log("connected to DB");
})
.catch((err) => {
    console.log(err);
});

async function main() {
    await mongoose.connect(MONGO_URL);
}

app.set("view engine", "ejs"); 
app.set("views" , path.join(__dirname , "views"));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.engine("ejs" , ejsMate);
app.use(express.static(path.join(__dirname , "/public")));

const sessionOptions = {
    secret : "mysupersecretcode",
    resave : false,
    saveUninitialized : true,
    cookie : {
        expires : Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge : 7 * 24 * 60 * 60 * 1000,
        httpOnly : true,
    },
    //for above one cookie : This cookie object sets a cookie that expires in 7 days (maxAge) 
    // and is only accessible by the server (httpOnly: true).
};

app.use(session(sessionOptions));
//for above : This sets up a session so that after logging in, a user's info is saved . Without session, the user would be logged out on the next request. 
app.use(flash());
//for above : Allows you to show temporary messages like "Successfully Logged In" or "Wrong Password".These messages disappear on refresh.

//Day 50 - 07 : Configuring Strategy from line 61 to 78
app.use(passport.initialize());
// for above : Starts the Passport system . Without this, Passport doesn’t work at all.  Think: "Turn Passport ON."

app.use(passport.session());
// for above : Start Passport to use session to remember the user.

passport.use(new LocalStrategy(User.authenticate()));
// for above : LocalStrategy means users log in with username + password . User.authenticate() is a Passport method from passport-local-mongoose . It checks if username and password are correct.

passport.serializeUser(User.serializeUser());
// for above :  We are telling Passport : "After a user logs in, save only their user ID in the session to keep it small and fast."


passport.deserializeUser(User.deserializeUser());
//for above :  We are telling Passport : "When the user comes back, use the saved ID to find the full user info from the database."

 
//explanation : 
//serializeUser → Store user's unique ID in the session when logged in.
//deserializeUser → Use that ID from the session to find the full user info on every request, so you can recognize the logged-in user and keep them logged in.

app.use((req , res , next) => {
    res.locals.success = req.flash("success");
    //Flash 1 B ] This above single line :  puts the success message into res.locals.success so you can show it to the user in the page.
    //Extra Comment : This above line : takes the flash message stored in "success", and puts it into res.locals.success . So that the EJS page can use it.

    // Flash 1 A ]   \controllers\listing.js
    //Flash 1 C ]  \views\includes\flash.ejs
    
    res.locals.error = req.flash("error");
    //This above single line: puts the error message into res.locals.error so you can show it to the user in the page.

    // Day 51 - 03 Add Styling 
    res.locals.currUser = req.user;
    // This above line : puts the req.user's data into res.locals.currUser so you can access it in ejs views (templates).`
    //req.user is come from middleware.js file 
    next();
   // After next(), the code moves to the next part like routes "/listings".
});

//Day 50 - 08 : Demo User 
//Example : 
// app.get("/demouser" , async (req , res) => {
//     let fakeUser = new User({
//         email : "student@gmail.com",
//         username : "delta-student",
//     });

//     let registeredUser = await User.register(fakeUser , "helloworld");
//     res.send(registeredUser);
// });
//for above single line : User.register(fakeUser, "helloworld") is a Passport-Local-Mongoose method that creates 
// a new user and securely hashes the password before saving it to the database.

app.use("/listings" , listingRouter);
//for above one :  "if a route starts with /listings, go to the listings router (which is stored in the variable listings, and is imported from listing.js)."

app.use("/listings/:id/reviews" , reviewRouter);
//for above one: "If a route starts with /listings/:id/reviews, go to the reviews router (which is stored in the variable reviews, and is imported from review.js)."

app.use("/" , userRouter);      
//for above one : Any request starting with / will be passed to userRouter for handling.

//Day 45 : 05 : ExpressError : From line 109 to 139 and ExpressError.js file 

//ExpressError

//localhost:8080/listings ki jagah , ye search kiya localhost:8080/hello to ye error generate hoga : Pages not found
app.all("*" , (req , res , next) => {
    next(new ExpressError(404 , "Pages not found"));
});


//fro below one , ye sabhi ke liye error generate karne ke liye use hoge  : //Index Route  , Create Route , Edit Route  

app.use((err , req , res , next) => {
    let { statusCode = 500 , message = "Something Went Wrong"} = err;
    res.status(statusCode).render("error.ejs" , {message});
    // res.status(statusCode).send(message);
});


app.listen(8080 , () => {
    console.log("server is listening on port 8080");
});
    
const express = require("express");
const router = express.Router();
// const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");

const userController = require("../controllers/users.js")

//Day 50 - 09 : Signup User - GET 
// IMP  ➡️➡️ ✅router.get("/signup" , userController.renderSignupForm);
// for above one : When the user goes to /signup, this router will respond and render signup.ejs.
//For Above Code : Day 52 - 03 MVC For Reviews_Users
//Explanation is on listing.js (Routes) File : (C:\MajorProject\routes\listing.js)


router
.route("/signup")
.get(userController.renderSignupForm)
.post(wrapAsync(userController.signup));
//Explanation is on listing.js (Routes) File :  for router.route or (get and post)

router
.route("/login")
.get(userController.renderLoginForm)
.post(
    //Day 51 - 05 : post-Login page 
    saveRedirectUrl,
        // for above line :  When user submits the login form, this route runs.

    passport.authenticate("local" , {
    //for above one : This uses Passport's local strategy to authenticate the user , based on username and password.

    failureRedirect : "/login",
        //for above one : If login fails, the user is redirected back to the login page.

    failureFlash : true,
        //for above one : If login fails, an error message is shown using flash messages.
    }),
    userController.login
);

router.get("/logout" , userController.logout );
//For Above : MVC 


module.exports = router;
const User = require("../models/user.js");

module.exports.renderSignupForm =  (req , res) => {
    res.render("users/signup.ejs");
}

module.exports.signup = async (req , res) => {
        try {
    let { username , email , password} = req.body;
    // for above line : It takes username, email, and password from the form and stores them in variables : username, email, and password.

    const newUser = new User({email , username});
    //for above line : //This line creates a new user object with the provided email and username from the request body and stores it in the `newUser` variable.

    const registeredUser = await User.register(newUser , password);
    //for above line : This line registers the new user with the given password and saves it to the database securely.
    //`User.register()` is a method added by `passport-local-mongoose` that creates a new user, hashes the password, and stores the user data in MongoDB.

    console.log(registeredUser);

    //Day 51 - 04 : Login after Signup 
    req.login(registeredUser , (err) => {
         //For above: req.login() is a method provided by Passport.js.
         //Calling req.login(registeredUser, callback) in Passport.js means the user is logged in automatically right after signing up, 
         // creating an active session without needing to re-enter credentials.
         
        if (err) {
            return next(err);
        };
        req.flash("success" , "Welcome to Wanderlust");
        res.redirect("/listings");
    });
    //for above one :   This line sets a flash message of type 'success' with the text 'Welcome  to Wanderlust!' to show after redirecting to the /listings page.
    } catch (e) {
        req.flash("error" , e.message);
        res.redirect("/signup");
        //above one : This line sets a flash message of type 'error' with the text from the error message to show before redirect to /signup page.
    }
}

module.exports.renderLoginForm = (req , res) => {
    res.render("users/login.ejs");
}


module.exports.login = async (req , res) => {
        req.flash("success" , "Welcome back to Wanderlust!");
        let redirectUrl = res.locals.redirectUrl || "/listings";
        res.redirect(redirectUrl);
        // 1) res.redirect("/listings");
        //for above one :  // This line sets a flash message of type 'success' with the text 'Welcome back to Wanderlust!' to show after redirecting to the /listings page.
}

module.exports.logout = (req , res, next) => {
    req.logout((err) => {
        //for above : req.logout() is a method provided by Passport.js.
        // It logs the user out by removing the user's session from the server.
        // It takes a callback with err to handle any errors during logout
        
        if (err) {
            return next(err);
        }
        //for above : If there is an error during logout, it is passed to the next() function . next(err) sends the error to the Express error handler middleware.

        req.flash("success" , "you are logged out");
        res.redirect("/listings");
    });
}

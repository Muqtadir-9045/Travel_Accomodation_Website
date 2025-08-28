// Day 48 - 03 : Restructuring Listings
//Day 48 - 04 : Restructuring Reviews

// const express = require("express");
// const app = express();
// const users = require("./routes/user.js");
// const posts = require("./routes/post.js");

// app.get("/" , (req , res) => {
//     res.send("Hi , I am a root");
// })
 
// app.use("/users" , users);
// //for above one: "if a route starts with /users, go to the users router (which is stored in the variable users, and is imported from user.js)."

// app.use("/posts" , posts);
// //for above one: "if a route starts with /posts, go to the posts router (which is stored in the variable posts, and is imported from post.js)."

// app.listen(3000 , () => {
//     console.log("Server is Listening on port 3000");
// });




// //Day 48 - 06 : Sending Cookies 

// const express = require("express");
// const app = express();

// app.get("/getcookies" , (req , res) => {
//     res.cookie("greet" , "namaste");
//     res.cookie("madeIn" , "India");
//     res.send("sent you some cookies!")
// });
// ////for above 
// ////To check Output : GO on inspect then , >> this , then application , now left side cookies option is there ,
// ////below there is a link , click link then output is come  


// app.listen(3000 , () => {
//     console.log("Server is Listening on port 3000");
// });




//Day 48 - 07 : Cookie Parser

// const express = require("express");
// const app = express();
// const cookieParser = require("cookie-parser");

// app.use(cookieParser());

// app.get("/getcookies" , (req , res) => {
//     res.cookie("greet" , "namaste");
//     res.send("sent you some cookies!")
// });

// //Cookie Parser 
// app.get("/greet" , (req , res) => {
//     let { name = "anonymous"} = req.cookies;
//     //for above one : This line extracts the name cookie from the request; if it doesn't exist, it defaults to "anonymous".
//     res.send(`hi , ${name}`);
// });

// app.listen(3000 , () => {
//     console.log("Server is Listening on port 3000");
// })






// ////Day 48 - 08 : Signed Cookies

// const express = require("express");
// const app = express();
// const cookieParser = require("cookie-parser");

// app.use(cookieParser("secretcode"));

// app.get("/getsignedcookie" , (req , res) => {
//     res.cookie("made-in" , "India" , { signed : true });
//     res.send("signed cookie sent");
// });

// app.get("/verify" , (req , res) => {
//     console.log(req.signedCookies);
//     ////for above one : It is a special property provided by the cookie-parser middleware.
//     // //It stores all the cookies that were signed using { signed: true }
//     res.send("verified");
// });


// app.listen(3000 , () => {
//     console.log("Server is Listening on port 3000");
// })






//Day 49 - 02 : Express Sessions
// First install in vs termianl : npm i express-session

// const express = require("express");
// const app = express();
// const session = require("express-session");

// app.use(
//     session({ 
//         secret: "mysupersecretstring",
//         resave : false,
//         saveUninitialized : true,
//     }));

// app.use("/test" , (req , res) => {
//     res.send("test successdul");
// })
// app.listen(3000 , () => {
//     console.log("Server is Listening on port 3000");
// });




//Day 49 - 03 Exploring Session Options 

// const express = require("express");
// const app = express();
// const session = require("express-session");

// app.use(
//     session({ 
//         secret: "mysupersecretstring",
//         resave : false,
//         saveUninitialized : true,
//     }));

// app.get("/reqcount" , (req , res) => {
//     if (req.session.count) {
//         req.session.count++;
//     } else {
//         req.session.count = 1;
//     }
//     res.send(`You sent a request ${req.session.count} times`);
// });

// app.listen(3000 , () => {
//     console.log("Server is Listening on port 3000");
// });





//Day 49 - 04 : Storing_Using Session Info


// const express = require("express");
// const app = express();
// const session = require("express-session");

// const sessionOptions = {
//     secret: "mysupersecretstring",
//     resave: false,
//     saveUninitialized: true,
// };

// app.use(session(sessionOptions));

// //// Set name in session from query
// app.get("/register", (req, res) => {
//     let { name = "anonymous" } = req.query;
//     req.session.name = name;  // ✅ Store name in session
//     res.redirect("/hello");
// });

// //// Retrieve name from session
// app.get("/hello", (req, res) => {
//     res.send(`hello ${req.session.name}`);
// });

// app.listen(3000, () => {
//     console.log("Server is Listening on port 3000");
// });

// In output search below one 

//http://localhost:3000/register?name=apnacollege

//http://localhost:3000/register


//http://localhost:3000/hello




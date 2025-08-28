//Day 50 - 06 : User Model 
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose");

const userSchema = new Schema({
    email : {
        type : String,
        required : true,
    },
});

userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User" , userSchema);



// This 13 no line : plugin(passportLocalMongoose);
// adds everything needed for username/password authentication:
// i) It adds the username field automatically.
// ii) It does not store the password directly — it stores a hashed password and a salt for security.
// iii) It adds useful methods to the schema for registering and authenticating users.




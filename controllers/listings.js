const Listing = require("../models/listing");

module.exports.index =  async (req,res) => {
    const allListings = await Listing.find({});
    res.render("listings/index", { allListings }); 
}; 

module.exports.renderNewForm = (req,res) => {
    res.render("listings/new.ejs");
}

module.exports.showListing = async(req,res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id)
        //Jab user kisi image ya title par click karta hai, toh us listing ki unique ID ke basis par server uski full details show.ejs mein render karta hai using findById().
    .populate({
        path : "reviews" , 
        populate : {
            path : "author",
        },
    })
    .populate("owner");
    //For above one : Day 51 - 06 : Listing Owner 
    //For above one : Day 51 - 10 : Authorization for reviews part 2
 
    if(!listing) {
        req.flash("error" , "Listing you requested for does not exist!");
        res.redirect("/listings");
    }
    // for above one :  // If I delete a listing and visit its old link,
    // this will show "Listing you requested for does not exist!"
    res.render("listings/show.ejs" , {listing});
}



module.exports.createListing = async(req,res,next) => {
        let url = req.file.path;
        let filename = req.file.filename;
        if(!req.body.listing) {
            throw new ExpressError(400 , "Send valid data for listing");
        }
        const newListing = new Listing(req.body.listing);
        newListing.owner = req.user._id;
        // For above  : Day 50 - 07 Starting With Authorization 
        
        newListing.image = { url , filename };
        
        await newListing.save();
        req.flash("success" , "New Listing Created!");
        // Flash 1 A ] for above one single line :  When a new listing is created, req.flash("success", "New Listing Created!") 
        // stores the success message temporarily using the key "success". 
        res.redirect("/listings");
}

 
module.exports.renderEditFrom = async (req , res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error" , "Listing you requested for does not exist!");
        //This above line : stores the message **"Listing you requested for does not exist!"** in the flash under the key `"error"`.
        // for above one :  // If I delete a listing and visit its old link,
        // this will show "Listing you requested for does not exist!"
        res.redirect("/listings");
    }

    let originalImageUrl = listing.image.url;
    // for above one :   listing.image.url store in originalImageUrl .  This gets the Cloudinary URL from listing's image object

    originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250");
    // for above  : Transform Cloudinary URL to get 250px width version of image
    res.render("listings/edit.ejs" , {listing , originalImageUrl});
}

module.exports.updateListing = async (req , res) => {
    if(!req.body.listing) {
        throw new ExpressError(400 , "Send Valid Data for Listing");
    }
    let { id } = req.params;
    let listing = await Listing.findByIdAndUpdate(id , { ...req.body.listing });

    if(typeof req.file !== "undefined") {
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = { url , filename };
        await listing.save();
    }
    req.flash("success" , "Listing Updates!");
    res.redirect(`/listings/${id}`);
}

module.exports.destroyListing = async(req,res,next) => {
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    req.flash("success" , "Listing Deleted!");
    res.redirect("/listings");
}
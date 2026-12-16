const Listing = require("../models/listing");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;
const geoCodingClient = mbxGeocoding({ accessToken: mapToken });

module.exports.index = async(req,res) => {
    const alllistings = await Listing.find({});
    res.render("listings/index.ejs",{alllistings});
};

module.exports.renderNewForm = (req,res) => {
    res.render("listings/new.ejs");
};


module.exports.showListing = async (req, res) => {
    let { id } = req.params;

    const listing = await Listing.findById(id)
        .populate("owner")
        .populate({
            path: "reviews",
            populate: {
                path: "author"
            }
        });

    if (!listing) {
        req.flash("error", "Listing does not exist!");
        return res.redirect("/listings");
    }

    res.render("listings/show.ejs", {
        listing,
        currUser: req.user
    });
};



module.exports.createListing = async (req, res, next) => {
    let response = await geoCodingClient
    .forwardGeocode({
       query: req.body.listing.location,
       limit: 1
    })
    .send();

    try {
        const newListing = new Listing(req.body.listing);

        newListing.owner = req.user._id;

        newListing.geometry = response.body.features[0].geometry;

        if (req.file) {
            newListing.image = {
                url: req.file.path,
                filename: req.file.filename
            };
        }

        let savedListing = await newListing.save();
        console.log(savedListing);

        req.flash("success", "New listing created!");
        res.redirect("/listings");

    } catch (err) {
        next(err);
    }
};

module.exports.renderEditForm = async(req,res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id);
     if(!listing){
        req.flash("error","Listing you requested for does not exist!");
        return res.redirect("/listings");
    }
    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload","/upload/w_250");
    res.render("listings/edit.ejs", {listing, originalImageUrl});
};

module.exports.UpdateListing = async(req,res) => {
    let {id} = req.params;
    let listing = await Listing.findByIdAndUpdate(id,{...req.body.listing});

    if(typeof req.file !== "undefined") {
      let url = req.file.path;
      let filename = req.file.filename;
      listing.image = {url, filename};
      await listing.save();
    }
    req.flash("success","Listings Updated!");
    return res.redirect(`/listings/${id}`);
};

module.exports.DeleteListing = async(req,res) => {
    let {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success","Listings Deleted!");
    res.redirect("/listings");
};
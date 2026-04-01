const express =require("express");
const router =express.Router();
const wrapAsync = require('../utils/wrapAsync.js');
const flash=require("connect-flash");
const {isLoggedIn, isOwner , validatelisting} = require("../middleware.js");
const listingController =require("../controllers/listing.js");
const multer = require('multer');
const {storage} = require("../cloudConfig.js");
const upload =multer({storage});

const Listing = require('../models/listing.js');
router.use(flash());



// Index route
router
   .route('/')
   .get(wrapAsync(listingController.index)) //show listings
   .post(isLoggedIn,validatelisting , upload.single("listing[image]"),wrapAsync(listingController.createNewForm));//create a new listing


// New form route
router.get('/new',isLoggedIn,listingController.renderNewForm );

//threads route
router.get("/threads",isLoggedIn, wrapAsync(listingController.showThreads));

// Search route
router.get("/search", wrapAsync(listingController.searchListings));

router
   .route('/:id')
   .get(wrapAsync(listingController.showListing)) // show a specific listing
   .put(isLoggedIn,isOwner,validatelisting, upload.single("listing[image]"),wrapAsync(listingController.editForm))//update a route
   .delete( isLoggedIn,isOwner ,wrapAsync(listingController.deleteListing));//delete a specific listing

router.get('/:id/edit', isLoggedIn, isOwner, wrapAsync(listingController.renderEditForm));//show edit form


router.get('/category/:category', wrapAsync(listingController.filterByCategory)); //filter by category



module.exports =router;
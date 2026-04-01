const express = require("express");
const router = express.Router({mergeParams: true});
const wrapAsync = require('../utils/wrapAsync.js');
const flash=require("connect-flash");
const { isLoggedIn,validateReview, isAuthor } = require("../middleware.js");
const ReviewController  = require("../controllers/review.js");
router.use(flash());

const Listing = require('../models/listing.js');

const Review = require('../models/review.js');



//post review route
router.post("/", isLoggedIn,validateReview, wrapAsync(ReviewController.createReview));
//delete review route
router.delete("/:reviewid", isLoggedIn, isAuthor, ReviewController.deleteReview);

module.exports = router;
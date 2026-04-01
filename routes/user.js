const express =require("express");
const router =express.Router();
const User = require('../models/user.js');
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const Usercontrollers = require("../controllers/user.js");
const { saveRedirectUrl } = require("../middleware.js");


router
   .route("/signup")
   .get(Usercontrollers.renderSignUp) // render signup form 
   .post(wrapAsync(Usercontrollers.createUser)); // create a new  user


router
    .route("/login")
    .get(Usercontrollers.renderLogIn) // render login form
    .post(saveRedirectUrl,passport.authenticate('local',{ failureRedirect:'/login', failureFlash:true}),Usercontrollers.logIn);
             //authorized user 


//logout route
router.get("/logout",Usercontrollers.logOut);




module.exports= router;
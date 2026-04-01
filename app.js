if(process.env.NODE_ENV != "production"){
   require('dotenv').config();
}

const express = require('express');
const app = express();
const port = process.env.PORT || 8080;
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User  = require("./models/user.js");

const ExpressError = require('./utils/ExpressError.js');
const path = require('path');


//routes
const listings = require('./routes/listing.js');
const reviews =require('./routes/review.js');
const users = require("./routes/user.js");


// MongoDB connection
// const mongo_url = 'mongodb://127.0.0.1:27017/wanderlust';
const dburl = process.env.ATLASDB_URL;

main()
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

async function main() {
  await mongoose.connect(dburl);
}


// App setup
app.engine('ejs', ejsMate);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(methodOverride('_method'));

//creating session options
const sessionOptions = {
  secret: process.env.SECRET || "mysupersecretcode",
  resave : false,
  saveUnintialized:true,
  cookie:{
    expires: Date.now() + 7 *24 * 60 * 60 *1000,
    maxAge:7 *24 * 60 * 60 *1000,
    httpOnly : true,
  },
}
  


app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next)=>{
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  next();
});
// app.get("/demouser",async(req,res)=>{
//   let fakeuser = new User({
//     email : "prii@gmail.com",
//     username: "delta-stident"
//   });

//   let registeredUser = await User.register(fakeuser,"helloworld");
//   res.send(registeredUser);
// })

app.use("/listings", listings);
app.use("/listings/:id/reviews",reviews);
app.use("/", users);





//Reviews


// ✅ Handle all undefined routes (MUST BE AT END)
app.use((req, res, next) => {
  next(new ExpressError(404, 'Page Not Found'));
});

// ✅ Error handler middleware (ALWAYS LAST)
app.use((err, req, res, next) => {
  const { statusCode = 500 } = err;
  if (!err.message) err.message = 'Something went wrong!';
  res.status(statusCode).render('error.ejs', { err });
});

// Start server
app.listen(port, () => {
  console.log(`🚀 Server is running on http://localhost:${port}`);
});
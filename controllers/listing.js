const Listing = require('../models/listing.js');

module.exports.index= async (req, res) => {
  const alllistings = await Listing.find({});
  res.render('listings/index.ejs', { alllistings });
};

module.exports.renderNewForm = (req, res) => {
  res.render('listings/new.ejs');
};

module.exports.createNewForm =(async (req, res) => {
  let url = req.file.path;
  let filename = req.file.filename;
  const newListing = new Listing(req.body.listing);
  newListing.image = { url, filename };
  newListing.owner = req.user._id;
  await newListing.save();
  req.flash("success","New Listing Created!");
  res.redirect('/listings');
});

module.exports.showListing = (async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id)
                     .populate({
                 path: "review",
                populate: { path: "author" }
                 })
                .populate("owner");
  if (!listing) {
    req.flash("error", "Listing Not Found!");
    return res.redirect("/listings");
    
  }
  res.render('listings/show.ejs', { listing });
});

module.exports.renderEditForm =(async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "Listing Not Found!");
    return res.redirect("/listings");
  }

  originalImageUrl = listing.image.url.replace("/upload", "/upload/w_250");
  res.render('listings/edit.ejs', { listing , originalImageUrl });
 

});  

module.exports.editForm = (async (req, res) => {
  const { id } = req.params;
  let listing = await Listing.findById(id);
  await Listing.findByIdAndUpdate(id, { ...req.body.listing });

  if(typeof req.file != "undefined"){
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = { url, filename };
    await listing.save() ;
  }
  
  req.flash("success", "Listing Updated!");
  res.redirect(`/listings/${id}`);
});

module.exports.deleteListing = (async (req, res) => {
  const { id } = req.params;
  await Listing.findByIdAndDelete(id);
  req.flash("success", "Listing Deleted!");
  res.redirect('/listings');
});



module.exports.searchListings = (async (req, res) => {
     const {country : q} =req.query;
     const listing = await Listing.find({country:country});
     res.render('listings/show.ejs',{listing});
     
 
});

module.exports.filterByCategory = (async(req,res)=>{
  const {category} = req.params;
  const listings = await Listing.find({category:category});
  res.render('listings/index.ejs',{alllistings : listings});
});

module.exports.searchListings =(async (req, res) => {
  const query = req.query.q;
  if (!query) {
    return res.redirect("/listings");
  }

  // case-insensitive search across multiple fields
  const listings = await Listing.find({
    $or: [
      { title: { $regex: query, $options: "i" } },
      { description: { $regex: query, $options: "i" } },
      { category: { $regex: query, $options: "i" } }
    ]
  });

  res.render("listings/index.ejs", { alllistings : listings});
});

module.exports.showThreads = (async(req,res)=>{
   res.render("listings/threads.ejs");
}); 
const mongoose =require('mongoose');
const Review =require('./review');
const User = require('./user');

const listingSchema = new mongoose.Schema({
     title:{
        type:String,
        required:true
     },
     description:{
        type:String
     },
     image: {   
       url:String,
       filename:String
      },
     price:{
        type:Number
     },
     location:{
        type:String
     },
     country:{
        type:String
     },
     review :[
      {
         type:mongoose.Schema.Types.ObjectId,
         ref :"Review"
      }, 
     ],
     owner:{
       type: mongoose.Schema.Types.ObjectId,
       ref: "User"
     },
     category:{
      type:String,
      enum:["Mountains","Trending","Spa","Amazing pools","Arctic","Beach","Rooms","Villa"]
     }

 
});

listingSchema.post("findOneAndDelete", async(listing)=>{
   if(listing){
           await Review.deleteMany({_id: {$in : listing.review}});
   }
})
   
   

const Listing =mongoose.model("Listing", listingSchema);
module.exports = Listing;
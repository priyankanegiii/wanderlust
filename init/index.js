const mongoose= require('mongoose');
const mongo_url ='mongodb://127.0.0.1:27017/wanderlust';
const initData= require("./data.js");
const Listing = require('../models/listing.js');
const samplefeedback = require("./data2.js");
const Feedback = require('../models/feedback.js');

main()
  .then(()=>{
    console.log('Connected to MongoDB');
  })
  .catch((err)=>{
    console.log(err);
  });


async function main(){
    await mongoose.connect(mongo_url);
}

// const initDB = async ()=>{
//     await Listing.deleteMany({});
//     initData.data = initData.data.map((obj)=>({...obj, owner:'68fc82c3aa7fcc241ddd0168'}));
//     await Listing.insertMany(initData.data);    
// } 

// initDB();

const initDB = async()=>{
    await Feedback.deleteMany({});
    samplefeedback = samplefeedback.map((obj)=>({...obj, Owner:'68fc82c3aa7fcc241ddd0168'}));
    await Feedback.insertMany(samplefeedback);
}
initDB();
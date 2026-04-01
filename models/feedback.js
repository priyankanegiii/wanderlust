const mongoose =require('mongoose');
const User = require('./user');

const feedbackSchema = new mongoose.Schema({
    Title:{
        type:String,
        required:true
    },
    Owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    },
    Message:{
        type:String,
        required:true
    },
    createdAt:{
        type:Date,
        default:Date.now()
    }
})

const Feedback =mongoose.model("Feedback", feedbackSchema);
module.exports = Feedback;
const mongoose=require('mongoose');
const studentSchema=new mongoose.Schema({
    name:{
      type:String,
      required:[true,"enter your name"],
      trim:true
      },
    rollNo:
    {
      type:Number,
      required:[true,"Enter your rollno"],
      unique:true
    },
    course:{
      type:String,
      required:[true,"Enter your course"],
      trim:true
    },
    marks:{
        type: Number,
        required:[true,"Marks are required"],
        min:[0,"Enter a marks greater then 0"],
        max:[100,"Enter a marks less then 100"]
    }
});
module.exports=mongoose.model('Student',studentSchema);
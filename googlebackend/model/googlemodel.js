import mongoose from "mongoose";
const userschema=new mongoose.Schema(
   { 
    
    Google_id:{type:String , required:true},
    name: {type:String, required:true},
    email:{type:String, required:true},
    avatar:{type:String},
    createdAt:{type:Date,default:Date.now}

}
)

const model= mongoose.model("model",userschema);
export default model;
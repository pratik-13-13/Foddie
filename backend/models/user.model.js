import mongoose from "mongoose";

const userSchema = mongoose.Schema({

    fullname : {
        type:String,
        require:true
    },
    email: {
        type:String,
        require:true,
        unique:true,
    },
     fullname : {
        type:String,
        
    },
    mobile: {
        type:String,
        require:true
    },
    role: {
        type : String,
         require:true,
         enum:["user","owner", "diliveryboy"],
    },

}, {timestamps:true})

const User = mongoose.model("User",userSchema);
export default User
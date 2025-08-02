import mongoose from "mongoose";
export const accountSchema=new mongoose.Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    balance:{
        type:Number,
        required:true,
    }

})

export default mongoose.model("Account",accountSchema);
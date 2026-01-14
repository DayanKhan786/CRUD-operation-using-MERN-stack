import mongoose  from "mongoose"

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required: true,
        trim: true
    }, 
     email:{
        type:String,
        unique: true,
        required: true,
        lowercase: true,
        trim: true
    },
      address:{
        type:String,
        required: true
    }
})
export default mongoose.model("Users", userSchema);
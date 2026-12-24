const mongoose = require("mongoose")
const validator = require("validator")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")


const userschema = mongoose.Schema({
firstname : {
    type : String,
    required : true ,
    maxlength : 20,
},
lastname : {
    type :  String,
},
password : {
    type : String,
    validate(value){
       if(!validator.isStrongPassword(value)) {
            throw new Error("need strong password " , + value)
        }
    }
},
Email : {
    type :  String,
    required : true ,
    unique : true,
    validate(value) {
        if(!validator.isEmail(value)){
            throw new Error("Email is not valid" , + value)
        }
    }
},
age : {
    type : Number,
    max :60,
},
gender : {
    type : String,
    enum : ["male","female","other"],
   
    },
    
    

skill : {
    type : [String],
},
about : {
    type : String ,
    default : "i dont have any skills",
}
},{
timestamps : true 
})



userschema.methods.getJWT = async function () {
    const user = this;

    const token =  await jwt.sign({_id : user._id} , process.env.JWT_SECRET , {expiresIn : "1d"})

    return token;


}

userschema.methods.validatepass = async function(password) {
    const user = this;

    const pass= await bcrypt.compare(password , user.password)

    return pass;



}
const user = mongoose.model("User" , userschema)
module.exports = user ;
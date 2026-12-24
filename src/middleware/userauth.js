const jwt = require("jsonwebtoken")
const User = require("../model/user.js")


const userauth =  async (req,res , next) => {


try{
const {token}= req.cookies;

if(!token){
    throw new Error("token expired")
}

const decoded = await jwt.verify(token, process.env.JWT_SECRET)
if(!decoded){
    throw new Error("user not found")
}

const { _id } = decoded;
const user = await  User.findById(_id)

if(!user){
    throw new Error("USER NOT FOUND");

}
req.user = user;
next();

}catch(err){
    res.status(400).send("ERROR : " + err.message)
}

}

module.exports =userauth ;
const express = require("express")
const validateuser = require("../utils/validate.js")
const User = require("../model/user.js")
const authrouter = express.Router();
const bcrypt = require("bcrypt")


authrouter.post("/user/signup" ,async (req,res) => {
 
try {
    validateuser(req);
    const {firstname, lastname , Email , password, skill , about} = req.body;
    const passwordhash = await bcrypt.hash(password,10);
    
    const user = new User({ firstname , lastname, password : passwordhash, Email , skill , about
    })


    

    
    if(user?.skill.length > 10){
        throw new Error("cannot add more than ten skills")
    }
    if(user?.about.length > 50){
        throw new Error("not more than 50 characters")
    
        
    }
 await user.save();
 res.send("user details saved successfully");
} catch (err){
    res.status(400).send("ERROR :" + err.message)
            

}
})


authrouter.post("/login", async (req,res) => {
 try{
    const { Email , password} = req.body;

    const user = await User.findOne({Email : Email})
    if(!user){
        throw new Error("invalid credentials")
    }
    
    const isvalidpassword =await user.validatepass(password);
    if(!isvalidpassword){
        throw new Error("invalid credentials")
    }
    else{
        const token =await user.getJWT();
        res.cookie("token" , token, {expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)});
    
        res.send("login successful!!!");
    }
    }catch(err){
    res.status(400).send("ERROR : " + err.message)
 }
})



module.exports = authrouter;
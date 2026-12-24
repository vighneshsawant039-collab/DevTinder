const express = require ("express");
const connectdb = require("./config/db.js")
const app = express();
const User = require("./model/user.js")
const validateuser = require("./utils/validate.js")
require("dotenv").config();
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const cookies = require("cookie-parser");
const  userauth  = require("./middleware/userauth.js")
const getJWT = require("./model/user.js")
const validatepass = require("./model/user.js")

app.use(express.json());
app.use(cookies())
connectdb()
.then(() => {
    console.log("database is connect successfully")

app.listen(3000, () => {
console.log("server is listenin on port 3000")
});
})
.catch((err) => {
    console.error("database is not connected")

})


 

app.post("/user/signup" ,async (req,res) => {
 
try {
    validateuser(req);
    const {firstname, lastname , Email , password} = req.body;
    const passwordhash = await bcrypt.hash(password,10);
    
    const user = new User({ firstname , lastname, password : passwordhash, Email 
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


app.post("/login", async (req,res) => {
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

app.get("/profile",userauth , async (req ,res ) => {
try{
    const user = req.user;
    res.send( user)

    
        
    }catch(err){
        res.status(400).send("ERROR : " + err.message)
    }


})




app.get("/user", async (req,res ) => {
    const usermail = req.body.Email;

    try{
        console.log(usermail)
        const user =await User.find({Email : usermail})
        if(user.length ===0){
            res.send("user is not registered")
        }else{
        res.send(user);
        }
    }catch (err){
        res.status(404).send("something went wrong")
    }
})

app.get("/feed", async (req,res) => {
    
    try{
        const userfeed = await User.find({})
        res.send(userfeed)
    }catch(err){
        res.send("not found the data ")
    }
})



app.delete("/user", async (req,res) => {
const userid = req.body.userid

try{
    const delet = await User.findByIdAndDelete(userid)
    res.send('User deleted succesfully')
}catch(err){
    res.send("something went wrong")
}

}
)

app.patch("/user/:userid", async (req, res) => {

    const userid = req.params.userid;
    const data = req.body;

    try {
        const allowedupdates = [
            "firstname",
            "lastname",
            "about",
            "skill",
            "age"
        ];

        const update = Object.keys(data).every((k) =>
            allowedupdates.includes(k)
        );

        if (!update) {
            throw new Error("Cannot add parameter not in user model");
        }

        if (data?.skill?.length > 10) {
            throw new Error("Can't add more than 10 skills");
        }

        const user = await User.findByIdAndUpdate(
            userid,
            data,
            { new: true, runValidators: true }
        );

        if (!user) {
            return res.status(404).send("User not found");
        }

        res.send(user);

    } catch (err) {
        res.status(400).send("Something went wrong: " + err.message);
    }
});



            



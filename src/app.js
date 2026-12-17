const express = require ("express");
const connectdb = require("./config/db.js")
const app = express();
const User = require("./model/user.js")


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
 app.use(express.json());

app.post("/signup" ,async (req,res) => {
const user = new User(req.body)
    
try {
 await user.save();
 res.send("user details saved successfully");
} catch (err){
    res.send("data is not stored ")
}
})

app.get("/user", async (req,res ) => {
    const usermail = req.body.Email;

    try{
        console.log(usermail)
        const user =await  User.find({Email : usermail})
        if(!user){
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









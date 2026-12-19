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

app.post("/user/signup" ,async (req,res) => {
const user = new User(req.body)
    
try {
    if(user?.skill.length > 10){
        throw new Error("cannot add more than ten skills")
    }
    if(user?.about.length > 50){
        throw new Error("not more than 50 characters")
    
        
    }
 await user.save();
 res.send("user details saved successfully");
} catch (err){
    res.status(400).json({
            message: err.message
})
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



            



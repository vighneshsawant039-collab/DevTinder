const express = require ("express");

const app = express();

app.use("/admin" , (req,res,next) => {
const token = "xyzsfd";
const adminauthorised = token === "xyz";
if(adminauthorised){
    next();

}
else{
    res.status(401).send("unauthorised access")
}
})


app.get("/admin/data" ,(req,res ) => {
    console.log("user data is verified and send")
    res.send("data is authorised")
})


app.get("/new", ( req,res  ) =>{
throw new console.error("jnvjjfsnjdjfv ");
res.send("error is caught")

}
)

app.use("/", (err,req,res,next) =>{

if(err){
    res.status(401).send("something is wrong ")
}
})




















app.use("/test" , (req,res) => {
    res.send("respose is sended to home");

})



    app.get("/user" , (req, res , next) => {
        next()
    //res.send("first response")
    
    },
    [
    (req , res , next ) => {
        //res.send("2nd response")
        console.log("2nd response")
        next()
    }],
    (req , res , next) => {
        //res.send("3rd response")
        console.log("3rd response")
        next()
    }
    
)






    app.post("/user", (req,res) => {
        res.send("post user data")
    })

    app.delete("/user" , (req, res) => {
        res.send('deleted user data')
    })

    app.patch("/user" , (req, res) => {
        res.send("patched user data")
    })

    app.put("/user" , (req ,res) => {
        res.send("user data updated successful ")
    })


//app.use("/user", (req,res ) => {
 //   res.send("user response")
//})











app.listen(3000, () => {

console.log("server is listenin on port 3000")
})

const express = require ("express");

const app = express();


app.use("/test" , (req,res) => {
    res.send("respose is sended to home");

})



    app.get("/user" , (req, res) => {
    res.send("get user data")
    })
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


app.use("/user", (req,res ) => {
    res.send("user response")
})




app.use("/", (req,res) => {
    res.send("respose is sended");

})





app.listen(3000, () => {

console.log("server is listenin on port 3000")
})

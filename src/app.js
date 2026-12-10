const express = require ("express");

const app = express();


app.use("/test" , (req,res) => {
    res.send("respose is sended to home");

})


app.use("/", (req,res) => {
    res.send("respose is sended");

})





app.listen(3000, () => {

console.log("server is listenin on port 3000")
})

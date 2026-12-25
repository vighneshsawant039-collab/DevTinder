const express = require ("express");
const connectdb = require("./config/db.js")
const app = express();
const authrouter = require("./router/auth.js")
const profileroute = require("./router/profile.js")
require("dotenv").config();


const cookies = require("cookie-parser");
const  userauth  = require("./middleware/userauth.js");
const validateuser = require("./utils/validate.js");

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


 

app.use("/" ,authrouter)
app.use("/", userauth, profileroute)



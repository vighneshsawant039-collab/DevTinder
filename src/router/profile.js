const express = require ("express")
const profileroute = express.Router();


profileroute.get("/profile",  async (req ,res ) => {
try{
    const user = req.user;
    res.send( user)

    
        
    }catch(err){
        res.status(400).send("ERROR : " + err.message)
    }


})


module.exports = profileroute;

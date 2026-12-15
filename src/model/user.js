const mongoose = require("mongoose")

const userschema = mongoose.Schema({
firstname : {
    type : String
},
lastname : {
    type :  String
},
Email : {
    type :  String
},
age : {
    type : Number
},
gender : {
    type : String
}
})

const user = mongoose.model("User" , userschema)

module.exports = user ;
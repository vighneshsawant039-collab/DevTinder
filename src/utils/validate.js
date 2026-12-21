
const validate = require("validator")



const validateuser = (req) => {
    const { firstname, lastname, password , Email } = req.body;

    if (!firstname || !lastname) {
        throw new Error("please enter full name")
    }
    else if (!validate.isStrongPassword(password)) {
        throw new Error("enter a strong password");
    }
    else if (!validate.isEmail(Email)){
throw new Error("email is not strong")
    }
}

module.exports = validateuser;
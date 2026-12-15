
const mongoose = require ("mongoose")


const connectdb = async () => {
    await mongoose.connect("mongodb://gulkrav77_db_user:KdftprfeNoqeI2GA@ac-l6t7yhg-shard-00-00.3vafnwr.mongodb.net:27017,ac-l6t7yhg-shard-00-01.3vafnwr.mongodb.net:27017,ac-l6t7yhg-shard-00-02.3vafnwr.mongodb.net:27017/?ssl=true&replicaSet=atlas-uj9h1u-shard-0&authSource=admin");
}

module.exports = connectdb;
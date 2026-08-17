const mongoose = require("mongoose");

 async function connectDb() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Data Base is connected successfully....");
      }
     catch (err) {
        console.log("DataBase connection error...");
        console.log(err);
    }
}

module.exports = connectDb;


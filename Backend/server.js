require("dotenv").config();
const connectDb = require('./src/db/db');
const app = require('./src/index');

connectDb();

app.listen(3080, ()=>{
    console.log("Server is running at 3080.....");
});

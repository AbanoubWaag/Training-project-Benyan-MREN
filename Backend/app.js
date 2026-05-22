require("dotenv").config();
const express = require("express")
const mongoose = require("mongoose")

const app = express()

app.use(express.json())

//simple logger
if(process.env.NODE_ENV === "dev") {
    app.use ((req, res, next)  => {
  
        console.log(`${req.method} $(req.originalUrl}`)
        next();
    });
}


app.get("/test", (req , res) => {
    res.json({msg: "test route"})
})

const connectToDb = async () => {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("connected to db");
};

const port = process.env.PORT || 3000;
connectToDb().then(() => {
    app.listen(port, () => console.log("server is running"));
}).catch(err => console.error(err));

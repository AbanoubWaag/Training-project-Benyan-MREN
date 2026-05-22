const { required } = require("joi")
const mongoose = require("mongoose")

const bcrypt = require ("bcrypt")

const adminSchema = new mongoose.Schema({

    username: {
        type: String,
        required: [true, "username is required"]
    },
    email: {
        type:String,
        required: [true, "Email is required"]
    },
    password: {
        type:String,
        required: [true, "Password is required"],
        minlength: 6,
        select: false,
    }
}, {timestamps:true})

adminSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 10)
});

adminSchema.method.comparePassword = async function (matchedPassword)   {
    return await bcrypt.compare(matchedPassword, this.password);
}         // came from req.body
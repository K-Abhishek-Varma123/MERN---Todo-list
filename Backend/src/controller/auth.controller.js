const userModel = require("../models/model.user");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

async function register(req,res)
{
    const {username, email, password} = req.body;

    const valid = await userModel.findOne({
        $or: [
            {username},
            {email}
        ]
    })
    if(valid)
    {
        return res.status(400).json({
            message:"User Already exist"
        })
    }

    const bypass = await bcrypt.hash(password,10);

    const user = await userModel.create({
        username,
        email,
        password: bypass,
    });

    res.status(201).json({
        message: "Created new user Succcessfully",
        user:{
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}
//login
async function login(req,res)
{
    try{
        const {username,email,password} = req.body;

        const valid = await userModel.findOne({
            $or: [
                {username},
                {email}
            ]
        })
        if(!valid)
        {
            return res.status(401).json({
                message : "Invalid username or email"
            })
        }
        const decode = await bcrypt.compare(password,valid.password);
        if(!decode)
        {
            return res.status(401).json({
                message: "Incorrect password"
            })
        }
        const token = jwt.sign({
            id: valid._id
        },process.env.JWT_SECRET)

        res.cookie("token",token,{
            httpOnly: true,
            //In Local development.
            secure: false,
            sameSite: "lax"
        });

        res.status(200).json({
            message:"login successful",
            user:{
                id: valid._id,
                username: valid.username,
                email: valid.email
            }
        })
    }
    catch(err)
    {
        res.status(500).json({
            message: "Server side error",
            error: err.message
        })
    }
}
async function logout(req,res)
{
    const token = req.cookies.token;
    res.clearCookie("token",token);
    
    res.status(200).json({
        message: "Logout Successfully"
    });
}

module.exports = { register, login, logout };
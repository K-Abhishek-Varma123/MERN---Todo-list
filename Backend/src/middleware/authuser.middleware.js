const express = require("express");
const jwt = require("jsonwebtoken");

async function authUser(req,res,next)
{
    const token = req.cookies.token;
    if(!token)
    {
        return res.status(401).json({
            message:"UnAuthorized"
        });
    }
    try{
        const decode = jwt.verify(token , process.env.JWT_SECRET);
        if(!decode)
        {
            return res.status(401).json({
                message: "Authntication failed relogin"
            });
        }
        //going to create new method and store the assigned part
        req.user = decode;
        next();
    }
    catch(err)
    {
        console.log(err);
        return res.status(403).json({
            message: "Invalid token auhthentication fail"
        })
    }
}

module.exports = { authUser }
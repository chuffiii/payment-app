require ('dotenv').config();
const express = require('express');
const router = express.Router();
const zod = require("zod");
const { User, Account } = require("../db");
const jwt = require("jsonwebtoken");
const { authMiddleware } = require('../middleware');

const signupBody = zod.object({
    username: zod.string().email(),
    firstName: zod.string(),
    lastName: zod.string(),
    password: zod.string()
})

router.post("/signup", async (req, res) => {
    const result = signupBody.safeParse(req.body)
    if (!result.success) {
        return res.status(411).json({
            message: "Email already taken / Incorrect inputs"
        })
    }

    const existingUser = await User.findOne({
        username: req.body.username
    })

    if (existingUser) {
        return res.status(411).json({
            message: "Email already taken/Incorrect inputs"
        })
    }

    const user = await User.create({
        username: req.body.username,
        password: req.body.password,
        firstName: req.body.firstName,
        lastName: req.body.lastName,
    })
    const userId = user._id;

    const account = await Account.create({
        userId , 
        balance : 1+Math.random() * 10000
    })

    const token = jwt.sign({
        userId
    }, process.env.JWT_SECRET);

    res.json({
        message: "User created successfully",
        token: token,
        firstName: user.firstName
    })
})

const signinBody = zod.object({
    username: zod.string().email(),
    password: zod.string()
})

router.post('/signin', async (req,res) => {
    const result = signinBody.safeParse(req.body);
    if(!result.success){
        return res.status(411).json({
            message: "Invalid creds"
        })
    }
    const user = await User.findOne({
        username:req.body.username,
        password: req.body.password
    });
    if (user) {
        const token = jwt.sign({
            userId: user._id
        }, process.env.JWT_SECRET);
  
        res.json({
            token: token,
            firstName : user.firstName
        })
        return;
    } 
    res.status(411).json({
        message: "Error while logging in"
    })

})

const updatedBody = zod.object({
        password : zod.string().optional(),
        firstName : zod.string().optional(),
        lastName : zod.string().optional(),
    })

router.put('/user', authMiddleware, (req,res) => {

    const result = updatedBody.safeParse(req.body);
    if(!result.success){
        return res.status(411).json({
            message: "Error while updating information"
        })
    }
    else{
        return res.status(200).json({
            message: "updated successfully"
        })
    }
})

router.get("/bulk", authMiddleware, async (req, res) => {

    const filter = req.query.filter || "";
    const users = await User.find({
        _id: { $ne: req.userId }, // exclude logged in user
        $or: [{
            firstName: {
                "$regex": filter
            }
        }, {
            lastName: {
                "$regex": filter
            }
        }]
    })
    res.json({
        user: users.map(user => ({
            username: user.username,
            firstName: user.firstName,
            lastName: user.lastName,
            _id: user._id
        }))
    })
})

module.exports = router;
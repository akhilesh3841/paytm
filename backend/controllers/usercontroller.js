import dotenv from "dotenv";
dotenv.config();

import jwt from "jsonwebtoken";
import zod from "zod";
import User from "../userschema.js";
import Account from "../balanceschema.js";
import bcrypt from "bcrypt";

const signupSchema = zod.object({
    username: zod.string().email(),
    password: zod.string().min(6),
    firstName: zod.string(),
    lastName: zod.string(),
});

const signinSchema = zod.object({
    username: zod.string().email(),
    password: zod.string().min(6),
});

const updateBody = zod.object({
    password: zod.string().optional(),
    firstName: zod.string().optional(),
    lastName: zod.string().optional(),
});

export const signup = async (req, res) => {
    // Validate request body using Zod schema
    const validationResult = signupSchema.safeParse(req.body);
    if (!validationResult.success) {
        return res.status(400).json({ error: "Invalid Data" });
    }

    try {
        // Check if user already exists
        const existingUser = await User.findOne({
            username: req.body.username,
        });
        if (existingUser) {
            return res.status(400).json({ error: "Username already exists" });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(req.body.password, 10);

        // Create a new user
        const user = await User.create({
            username: req.body.username,
            password: hashedPassword,
            firstName: req.body.firstName,
            lastName: req.body.lastName,
        });

        // Create an account for the user with a random initial balance
        const initialAmount = Math.round(1 + Math.random() * 10000);
        await Account.create({
            userId: user._id,
            balance: initialAmount,
        });

        // Generate a JWT token
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "2h" }
        );

        // Send response
        res.status(201).json({
            message: "User Created",
            userId: user._id,
            username: user.username,
            firstName: user.firstName,
            lastName: user.lastName,
            token,
            initialAmount,
        });
    } catch (error) {
        console.error("Error during signup:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};




export const login = async (req, res) => {
    // Validate request body using Zod schema
    const validationResult = signinSchema.safeParse(req.body);
    if (!validationResult.success) {
        return res.status(400).json({ error: "Invalid Data" });
    }

    try {
        // Find user by username
        const user = await User.findOne({ username: req.body.username });
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        // Check if the password matches
        const match = await bcrypt.compare(req.body.password, user.password);
        if (!match) {
            return res.status(401).json({ error: "Invalid credentials" });
        }

        // Find the user's account
        const account = await Account.findOne({ userId: user._id });
        if (!account) {
            return res.status(404).json({ error: "Account not found" });
        }

        const initialAmount = account.balance;

        // Generate JWT token
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "2h" }
        );

        res.status(200).json({
            message: "Logged in Successfully",
            token,
            initialAmount
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};


export const getuser = async (req, res) => {
    const account=await Account.findOne({
        userId: req.userId
    })
    const user=await User.findOne({
        _id:req.userId
    })
    res.status(200).json({
        msg:"authenticated successfully",
        initialAmount:account.balance,
        username:user.username,
    })
};
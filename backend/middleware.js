import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config(); // Load environment variables

export const authmiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

    // Check if Authorization header is present and starts with 'Bearer '
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: "Not authenticated 1" });
    }

    const jwtToken = authHeader.split(' ')[1]; // Extract the token

    try {
        // Verify the token
        // console.log("Authorization Header:", req.headers.authorization);
        console.log("Decoded Token:", jwt.decode(jwtToken));


        const data = jwt.verify(jwtToken, process.env.JWT_SECRET);
        req.userId = data.userId; // Attach userId to the request object
        next(); // Move to the next middleware or route handler
    } catch (error) {
        return res.status(401).json({ message: "Not authenticated 2" });
    }
};


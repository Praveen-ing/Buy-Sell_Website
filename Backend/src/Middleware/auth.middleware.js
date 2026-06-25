import jwt from "jsonwebtoken";
import User from "../models/User.models.js";
import dotenv from "dotenv";

dotenv.config(); 

const VerifyJwt = async (req, res, next) => {
    try {
        const token = req.cookies.token;
        if (!token) {
            return res.status(401).json({ error: 'Unauthorized request 1' });
        }

        const decodedToken = jwt.verify(token, process.env.JWT_SECRET_KEY);
        if (!decodedToken) {
            return res.status(401).json({ error: 'Unauthorized request 2' });
        }

        const user = await User.findById(decodedToken.userId);
        if (!user) {
            return res.status(401).json({ error: 'Invalid Access Token' });
        }

        req.user = user;
        res.status(201).json({ user: user });
        next();
    } catch (error) {
        throw error;
    }
};

export default VerifyJwt;

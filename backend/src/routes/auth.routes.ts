import { Router } from 'express';
import { UserModel } from '../models/User';
import * as jwt from "jsonwebtoken";
import { config } from '../config';

const router = Router();

router.post('/login', async (req, res) => {
    const { email, password } = req.body || {};
    const user = await UserModel.findOne({ email });
    if (!user || !(await (user as any).compare(password))) return res.status(401).json({ message: 'Invalid credentials' });
    const payload = {
        sub: String(user._id),
        role: user.role,
        clientId: String(user.clientId)
    };
    const token = jwt.sign(payload, config.jwtSecret, { 
        expiresIn: config.jwtExpiresIn as jwt.SignOptions["expiresIn"] 
    });
    return res.status(200).json({
        token, 
        role: user.role, 
        clientId: user.clientId 
    });
});

export default router;

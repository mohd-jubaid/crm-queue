import { Router } from "express";
import authRoutes from "./auth.routes";
import clientRoutes from "./clients.routes";
import leadRoutes from "./leads.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/clients", clientRoutes);
router.use("/leads", leadRoutes);

export default router;

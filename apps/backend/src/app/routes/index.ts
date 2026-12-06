import { Router } from "express";

const router = Router();

router.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "BBQ-K-Shop API is healthy",
    timestamp: new Date().toISOString(),
  });
});

export const appRoutes = router;

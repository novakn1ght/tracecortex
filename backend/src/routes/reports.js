
import express from "express";
const router = express.Router();

router.post("/", async (req, res) => {
  res.json({ message: "Report received", data: req.body });
});

export default router;

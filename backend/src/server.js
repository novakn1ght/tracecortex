
import express from "express";
import cors from "cors";
import reportRoutes from "./routes/reports.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/reports", reportRoutes);

app.listen(5000, () => console.log("TraceCortex API running"));

import express from "express";
import v1Api from "./v1/index.js";

const router = express.Router();

// route mounting
router.use("/v1" , v1Api);
// router.use("/v2",v2Api);
// router.use("/v3", v3Api);

export default router;
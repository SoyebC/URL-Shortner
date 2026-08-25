import { Router } from "express";

const router = Router();

import { createShortUrl, getUrl } from "../controller/url.controller.js";
router.post("/", createShortUrl);
router.get("/", getUrl);
export default router;

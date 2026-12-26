import { Router } from "express";
import express from "express";
import { razorpayWebhook } from "../controllers/webhookController.js";

const router = Router();

router.post(
    "/razorpay",
    express.raw({
        type: "*/*",
    }),
    (req, res, next) => {
       
        next();
    },
    razorpayWebhook
);

export default router;
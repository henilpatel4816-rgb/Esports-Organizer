import { Router, type IRouter } from "express";
import { SubmitContactBody, SubmitContactResponse } from "@workspace/api-zod";
import { logger } from "../lib/logger";

const router: IRouter = Router();

router.post("/contact", (req, res) => {
  const body = SubmitContactBody.parse(req.body);

  logger.info({ contact: body }, "Contact form submission received");

  const data = SubmitContactResponse.parse({
    success: true,
    message: "Thanks for reaching out! We'll get back to you soon.",
  });

  res.json(data);
});

export default router;

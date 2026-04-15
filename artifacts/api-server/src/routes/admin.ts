import { Router, type IRouter } from "express";
import { AdminLoginBody } from "@workspace/api-zod";

const router: IRouter = Router();

const ADMIN_PASSWORD = process.env["ADMIN_PASSWORD"] ?? "vexoradmin2025";
const ADMIN_TOKEN = "vexor-admin-token-secure-" + Buffer.from(ADMIN_PASSWORD).toString("base64");

router.post("/admin/login", (req, res) => {
  const { password } = AdminLoginBody.parse(req.body);
  if (password === ADMIN_PASSWORD) {
    res.json({ success: true, token: ADMIN_TOKEN, message: "Login successful" });
  } else {
    res.status(401).json({ success: false, message: "Invalid password" });
  }
});

export { ADMIN_TOKEN };
export default router;

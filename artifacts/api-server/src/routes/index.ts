import { Router, type IRouter } from "express";
import healthRouter from "./health";
import teamRouter from "./team";
import matchesRouter from "./matches";
import achievementsRouter from "./achievements";
import contactRouter from "./contact";
import statsRouter from "./stats";

const router: IRouter = Router();

router.use(healthRouter);
router.use(teamRouter);
router.use(matchesRouter);
router.use(achievementsRouter);
router.use(contactRouter);
router.use(statsRouter);

export default router;

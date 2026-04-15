import { Router, type IRouter } from "express";
import healthRouter from "./health";
import adminRouter from "./admin";
import teamRouter from "./team";
import matchesRouter from "./matches";
import achievementsRouter from "./achievements";
import creatorsRouter from "./creators";
import sponsorsRouter from "./sponsors";
import contactRouter from "./contact";
import statsRouter from "./stats";

const router: IRouter = Router();

router.use(healthRouter);
router.use(adminRouter);
router.use(teamRouter);
router.use(matchesRouter);
router.use(achievementsRouter);
router.use(creatorsRouter);
router.use(sponsorsRouter);
router.use(contactRouter);
router.use(statsRouter);

export default router;

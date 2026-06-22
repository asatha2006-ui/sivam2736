import express from "express";
import {
    verifyToken,
    verifyrole,
} from "../middleware/authmiddleware.js";

import {
    getusers,
    deleteuser,
    getprofile,
} from "../controllers/usercontroller.js";

const router = express.Router();

router.get(
    "/",
    verifyToken,
    verifyrole("admin"),
    getusers
);

router.delete(
    "/:id",
    verifyToken,
    verifyrole("admin"),
    deleteuser
);

router.get(
    "/me",
    verifyToken,
    getprofile
);

export default router;
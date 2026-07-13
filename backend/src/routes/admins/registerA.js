import express from "express"
import registerA from "../../controllers/admins/registerA.js"

const router = express.Router();

router.route("/").post(registerA.register)
router.route("/verifyCodeEmail").post(registerA.verifyCode)
export default router;
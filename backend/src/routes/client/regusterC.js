import express from "express"
import registerC from "../../controllers/client/registerC.js"

const router = express.Router();

router.route("/").post(registerC.register)
router.route("/verifyCodeEmail").post(registerC.verifyCode)
export default router;
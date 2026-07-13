import express from "express"
import loginClients from "../../controllers/client/loginC.js"

const router = express.Router();

router.route("/").post(loginClients.login)

export default router;
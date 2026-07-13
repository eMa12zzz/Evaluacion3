import express from "express"
import adminC from "../controllers/admin.js"

const router = express.Router();
router.route("/")
.get(adminC.getAdmin)
.post(adminC.insertAdmin)

router.route("/:id")
.put(adminC.deleteAdmin)
.put(adminC.updateAdmin)

export default router;
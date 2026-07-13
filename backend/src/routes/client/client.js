import express from "express"
import clientC from "../../controllers/client/client.js"

const router = express.Router();
router.route("/")
.get(clientC.getClient)
.post(clientC.insertClient)

router.route("/:id")
.put(clientC.deleteClient)
.put(clientC.updateClient)

export default router;
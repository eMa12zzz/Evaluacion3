import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import clientsCrud from "./src/routes/client/client.js";
import registerC from "./src/routes/client/regusterC.js";
import loginC from "./src/routes/client/loginC.js";
import adminCrud from "./src/routes/admin.js";
import registerA from "./src/routes/admins/registerA.js";
import loginA from "./src/routes/admins/loginA.js"

const app = express();

app.use(
cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
}),
)

app.use(cookieParser()),
app.use(express.json())

app.use("/clients", clientsCrud);
app.use("/clientsR", registerC);
app.use("/clientsL", loginC);
app.use("/admins", adminCrud);
app.use("/adminsR", registerA);
app.use("/adminsL", loginA)

export default app;

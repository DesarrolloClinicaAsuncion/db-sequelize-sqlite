import express from "express";
import sequelize from "./database.js";
import UserRoute from "./routes/UserRoute.js";

const app = express();
app.use(express.json());

app.use("/api", UserRoute);

const PORT = 3007;

sequelize.sync();

app.listen(PORT, "0.0.0.0", () => {
  console.log("Server corriendo en el puerto: ", PORT);
});

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const app = express();

// CORS abierto para permitir frontend local
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = require("./app/models");

// NO recrear la BD cada vez
db.sequelize
  .sync()
  .then(() => {
    console.log("Database synced.");
  })
  .catch((err) => {
    console.log("Failed to sync db: " + err.message);
  });

app.get("/", (req, res) => {
  res.json({ message: "Welcome to bezkoder application." });
});

require("./app/routes/tutorial.routes")(app);

const PORT = process.env.NODE_DOCKER_PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});

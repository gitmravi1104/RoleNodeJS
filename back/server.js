require("dotenv").config();
const express = require("express");
const cors = require("cors");


const sequelize = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api", require("./routes/user.routes"));

sequelize.sync({ alter: true })
  .then(() => {
    console.log("MySQL connected & tables synced");
    app.listen(process.env.PORT, () =>
      console.log(`Server running on ${process.env.PORT}`)
    );
  })
  .catch(err => console.error(err));

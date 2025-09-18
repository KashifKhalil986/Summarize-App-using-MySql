const express = require("express");
const dotenv = require("dotenv");
const sequelize = require("./config/db");
const cors = require('cors'); 
const authRoutes = require("./routes/authRoutes");
const changePasswordRoute = require("./routes/changePasswordRoute");
const summaryRoutes = require("./routes/summaryRoutes");
const  generateSummary= require("./routes/generateSummaryRoutes");

  dotenv.config();
  const app = express();
  app.use(cors())
  app.use(express.json());


  app.use("/api/auth", authRoutes);
  app.use("/api/user", changePasswordRoute);
  app.use("/api/summary", summaryRoutes);
  app.use("/api/generate-summary", generateSummary);

    sequelize.sync() 
     .then(() => {
     console.log("model synced");
     app.listen(5000, () => {
      console.log(`server running on port 5000`);
     });
   })
   .catch((err) => {
    console.error("error:", err);
   });

const { Sequelize } = require("sequelize");
require("dotenv").config(); 

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT,
  }
);

async function dbTesting() {
    try {
        sequelize.authenticate();
        console.log("db connected successfully")
        
    } catch (error) {
        console.log("db not connected",error)
    }
}
dbTesting();

module.exports = sequelize;

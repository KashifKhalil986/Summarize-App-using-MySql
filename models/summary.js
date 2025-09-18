const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./user");


const Summary = sequelize.define("Summary", {
  originalText: { type: DataTypes.TEXT, allowNull: false },
  summarizedText: { type: DataTypes.TEXT, allowNull: false },
}
);


User.hasMany(Summary, { foreignKey: "userId", onDelete: "CASCADE" });
Summary.belongsTo(User, { foreignKey: "userId" });

module.exports = Summary;

const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const bcrypt = require("bcrypt");

User = sequelize.define("User", {
    name: { type: DataTypes.STRING },
    email: { type: DataTypes.STRING, unique: true, allowNull: false },
    password: { type: DataTypes.STRING, allowNull: false },
}
);

User.beforeCreate(async (user) => {
    const hashedPassword = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(user.password, hashedPassword);
}
);

User.beforeUpdate(async (user) => {
    if (user.changed("password")) {
        const hashedPassword = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password, hashedPassword);
    }
}
);

module.exports = User;

require("dotenv").config();

const { Sequelize } = require("sequelize");
const fs = require("fs");

const sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: "postgres",
    logging: false,
    dialectOptions: {
        ssl: {
            require: true,
            rejectUnauthorized: true,
            ca: fs.readFileSync(__dirname + "/prod-ca-2021.crt", "utf8")
        }
    }
});

module.exports = sequelize;
const { DataTypes } = require("sequelize");  //DB table declaration 
const sequelize = require("../db");

const Item = sequelize.define("Item", {

    item_name: {
        type: DataTypes.STRING,
        allowNull: false
    },

    description: {
        type: DataTypes.TEXT
    },

    location: {
        type: DataTypes.STRING,
        allowNull: false
    },

    reported_by: {
        type: DataTypes.STRING,
        allowNull: false
    },

    status: {
        type: DataTypes.ENUM("Lost", "Found", "Recovered"),
        defaultValue: "Lost",
        allowNull: false
    }

}, {
    tableName: "items",
    timestamps: true
});

module.exports = Item;
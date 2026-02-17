const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Review = sequelize.define("Review", {
  company: DataTypes.STRING,
  pros: DataTypes.TEXT,
  cons: DataTypes.TEXT,
  rating: DataTypes.INTEGER
});

module.exports = Review;

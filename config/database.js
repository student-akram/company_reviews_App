const { Sequelize}=require('sequelize');

const sequelize=new Sequelize(
    "company_reviews",
    "root",
    "root",{
        host:"localhost",
        dialect:"mysql"
    }

);
module.exports=sequelize;

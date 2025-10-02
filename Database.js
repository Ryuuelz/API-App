import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("json_test", "root", "", {
    host: "localhost",
    dialect: "mysql"
})
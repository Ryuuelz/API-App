import { DataTypes } from "sequelize";
import { sequelize } from "./Database.js";

export const Data = sequelize.define("Data", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true
    },
    productID: {
        type: DataTypes.STRING,
        allowNull: false
    },
    productName: {
        type: DataTypes.STRING,
        allowNull: false
    },
    amount: {
        type: DataTypes.STRING,
        allowNull: false
    },
    customerName: {
        type: DataTypes.STRING,
        allowNull: false
    },
    status: {
        type: DataTypes.BOOLEAN
    },
    transactionDate: {
        type: DataTypes.DATE,
        allowNull: false
    },
    createBy: {
        type: DataTypes.STRING,
        allowNull: false
    },
    createOn: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, { createdAt: "createOn"})

export const Status = sequelize.define("Status", {
    id: { 
        type: DataTypes.INTEGER,
        primaryKey: true
    },
    name: { 
        type: DataTypes.STRING,
        allowNull: false
    }
}, {freezeTableName: true  })
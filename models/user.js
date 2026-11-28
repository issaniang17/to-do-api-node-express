const sequelize = require('./neonDB')
const {DataTypes} = require('sequelize')

const User = sequelize.define('User',{
    id:{
        type: DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true,
        unique:true,
        allowNull:false
    },
    email:{
        type: DataTypes.STRING,
        trim: true,
        allowNull:false,
        unique:true,
    },
    password:{
        type: DataTypes.STRING,
        trim:true,
        allowNull:false
    },
     prenom:{
        type: DataTypes.STRING,
        trim:true,
        allowNull:false
    },
     nom:{
        type: DataTypes.STRING,
        trim:true,
        allowNull:false
    }
}, {timestamps: true})

module.exports = User
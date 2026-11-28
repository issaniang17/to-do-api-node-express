const sequelize = require("./neonDB")

const connectNeonDB = async()=>{
    try {
        await sequelize.authenticate()
        await sequelize.sync()
        console.log('Connexion reussie avec la BD NEON et Table synchroniser')
    } catch (error) {
        console.log(error)
    }
}

module.exports = connectNeonDB
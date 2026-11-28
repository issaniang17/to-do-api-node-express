const mongoose = require('mongoose')

const connectDB = () =>{
    try {
        mongoose.connect(process.env.DB_MONGO)
        console.log("Connexion a la BD reussie")
    } catch (error) {
        console.log(error)
    }
}

module.exports = connectDB
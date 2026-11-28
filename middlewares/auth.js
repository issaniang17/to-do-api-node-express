const jwt = require('jsonwebtoken')

const auth = (req, res, next)=>{
    try {
        const token = req.headers.authorization.split(' ')[1]
        const decodeToken = jwt.verify(token, 'CLE_ACCESS_PRIMAIRE')
        req.auth = {
            userId: decodeToken.userId
        }
        next()
    } catch (error) {
        res.status(401).json({message: 'Veiller vous authentifier !'})
    }
}

module.exports = auth
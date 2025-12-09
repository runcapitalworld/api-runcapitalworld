import Unauthorized from '../exceptions/Unauthorized.mjs'
import jwt from 'jsonwebtoken'

export const validateToken = (req, res, next) => {
    try {
        const token = req.headers.authorization
        const decode = jwt.verify(token, process.env.KEY_TOKEN_JWT)
        req.idUser = decode.idUser,
        req.name = decode.name,
        req.email = decode.email,
        req.typeAccount = decode.typeAccount
        req.organizations = decode.organizations
        next()
    } catch (err) {
        throw new Unauthorized(err)
    }
}


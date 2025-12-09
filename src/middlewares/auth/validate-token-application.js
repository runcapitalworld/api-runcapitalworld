import Unauthorized from '../exceptions/Unauthorized.mjs'

export const validateTokenApplication = (req, res, next) => {
    try {
        const token = req.headers.authorization
        if (token === process.env.KEY_TOKEN_APPLICATION) {
            next()
        } else {
            throw new Unauthorized()
        }
    } catch (err) {
        throw new Unauthorized(err)
    }
}


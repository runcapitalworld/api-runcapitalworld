import {
    create,
    invite,
    login,
    recoverPassword,
    remove,
    search,
    update,
    validate
} from '../controller/users.js'

import { Router } from 'express'
import { validateToken } from '../middlewares/auth/validate-token.js'
import { validateTokenApplication } from '../middlewares/auth/validate-token-application.js'
import validator from '../validator/users.js'

const routes = Router()

routes.post('/users', validateTokenApplication, validator.create, create)
routes.post('/users/invite', validateTokenApplication, validator.invite, invite)

routes.post('/users/validate', validateTokenApplication, validator.validate, validate)
routes.get('/users', validateToken, validator.search, search)
routes.put('/users', validateToken, validator.update, update)
routes.delete('/users/:id', validateToken, validator.remove, remove)
routes.post('/login', validateTokenApplication, validator.login, login)
routes.post('/recoverPassword', validateTokenApplication, validator.recoverPassword, recoverPassword)
export default routes

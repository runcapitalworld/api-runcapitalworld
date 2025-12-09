import { create, remove, search, update, } from '../controller/leads.js'

import { Router } from 'express'
import { validateToken } from '../middlewares/auth/validate-token.js'
import validator from '../validator/leads.js'

const routes = Router()

routes.post('/leads', validateToken, validator.create, create)
routes.get('/leads', validateToken, validator.search, search)
routes.put('/leads', validateToken, validator.update, update)
routes.delete('/leads/:id', validateToken, validator.remove, remove)

export default routes

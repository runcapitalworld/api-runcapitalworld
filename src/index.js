import 'dotenv/config'

import express, { json } from 'express'

import ExceptionHandler from './middlewares/ExceptionHandler.js'
import Swagger from './middlewares/Swagger.js'
import dbMiddleware from './middlewares/db/dbMiddleware.js'
import routes from './routes/index.js'
import wrongWay from './middlewares/maintenance/wrongWay.js'

const app = express()

app.use(json())
app.use(dbMiddleware)
app.use(routes)
Swagger(app)
app.use(wrongWay)
ExceptionHandler.handle(app)

const port = process.env.PORT

app.listen(port, () => {
    console.info(`Aplicação inicializada na porta: ${port}`)
}).on('error', err => {
    if (err) console.error(err)
})

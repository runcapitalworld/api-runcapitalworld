import swaggerDocument from './documents/swagger.js'
import swaggerUi from 'swagger-ui-express'

export default async app => {
    app.use('/swagger', swaggerUi.serve, swaggerUi.setup(swaggerDocument, {
        swaggerOptions: {
            defaultModelsExpandDepth: -1,
            docExpansion: 'none',
            tryItOutEnabled: true
        }
    }))
}

import paths from './paths.js'

export default
{
    swagger: '2.0',
    info: {
        title: 'Module API',
        description: 'Project documentation RunCapitalWorld API',
        version: '1.0.0'
    },
    host: process.env.API_URL,
    paths,
    securityDefinitions: {
        bearerAuth: {
            name: 'Authorization',
            in: 'header',
            type: 'apiKey',
            description: 'JWT Authorization header'
        }
    },
    security: [{ bearerAuth: [] }]
}

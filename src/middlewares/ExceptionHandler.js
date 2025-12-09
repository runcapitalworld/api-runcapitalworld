import exportError from './logger/exportError.js'

function handleError (error, request, response, next) {
    const status = error.httpCode || 500

    const responseObject = {
        status,
        message: status === 400 ? JSON.parse(error.message) : error.message
    }

    exportError(error, request)

    return response
        .status(status)
        .json(responseObject)
}

export default {
    handle: app => {
        app.use(handleError)
    }
}

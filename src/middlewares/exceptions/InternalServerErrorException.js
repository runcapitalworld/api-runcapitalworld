import BaseException from './BaseException.js'
import StatusCode from '../http/StatusCode.js'

class InvalidOperationException extends BaseException {
    constructor (message = 'Internal Server Error Exception') {
        super(StatusCode.INTERNAL_SERVER_ERROR(), message, true)
    }
}

export default InvalidOperationException

import BaseException from './BaseException.js'
import StatusCode from '../http/StatusCode.js'

class InvalidOperationException extends BaseException {
    constructor (message = 'Invalid operation') {
        super(StatusCode.FORBIDDEN, message, true)
    }
}

export default InvalidOperationException

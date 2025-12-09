import BaseException from './BaseException.js'
import StatusCode from '../http/StatusCode.js'

class UnprocessableEntity extends BaseException {
    constructor (message = 'Unable to process instructions.') {
        super(StatusCode.UNAUTHORIZED, message, true)
    }
}

export default UnprocessableEntity

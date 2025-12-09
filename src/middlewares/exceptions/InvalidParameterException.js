import BaseException from './BaseException.js'
import StatusCode from '../http/StatusCode.js'

class DataNotFoundException extends BaseException {
    constructor (message = 'invalid parameters') {
        super(StatusCode.BAD_REQUEST(), message, true)
    }
}

export default DataNotFoundException

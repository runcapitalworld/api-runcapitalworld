import BaseException from './BaseException.js'
import StatusCode from '../http/StatusCode.js'

class DataAlreadyExistsException extends BaseException {
    constructor (message = 'Data already exists') {
        super(StatusCode.CONFLICT(), message, true)
    }
}

export default DataAlreadyExistsException

import BaseException from './BaseException.js'
import StatusCode from '../http/StatusCode.js'

class DataNotFoundException extends BaseException {
    constructor (message = 'Data not found') {
        super(StatusCode.NOT_FOUND(), message, true)
    }
}

export default DataNotFoundException

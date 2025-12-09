import BaseException from './BaseException.js'

class Unauthorized extends BaseException {
  constructor(message = 'Unauthorized') {
    super(401, message, true)
  }
}

export default Unauthorized

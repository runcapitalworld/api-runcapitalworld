import healthCheck from './paths/healthCheck.js'
import leads from './paths/leads.js'
import users from './paths/users.js'

let paths = Object.assign(
    healthCheck,
    users,
    leads
)

export default paths

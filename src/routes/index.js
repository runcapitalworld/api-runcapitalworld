import healthcheck from '../middlewares/maintenance/healthcheck.js'
import users from './users.js'
import leads from './leads.js'

const routes = [
    healthcheck,
    users,
    leads
]

export default routes

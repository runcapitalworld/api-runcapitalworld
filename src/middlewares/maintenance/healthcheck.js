import { Router } from 'express'

const router = Router()

router.route('/runcapitalworld/health')
    .get(async (_, res) => {
        const data = {
            uptime: process.uptime(),
            responsetime: process.hrtime(),
            message: 'OK',
            timestamp: Date.now(),
        }
        res.status(200).json(data)
    })

export default router

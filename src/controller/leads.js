import service from '../services/leads.js'

export const create = async (req, res, next) => {
    try {
        const result = await service.create({ ...req.body, organizations: req.organizations })
        return res.json(result)
    } catch (error) {
        return next(error)
    }
}

export const remove = async (req, res, next) => {
    try {
        const result = await service.remove(req.params.id)
        return res.json(result)
    } catch (error) {
        return next(error)
    }
}

export const search = async (req, res, next) => {
    try {
        const events = await service.search({ ...req.query, organizations: req.organizations })
        return res.json(events)
    } catch (error) {
        return next(error)
    }
}

export const update = async (req, res, next) => {
    try {
        const result = await service.update(req.body)
        return res.json(result)
    } catch (error) {
        return next(error)
    }
}


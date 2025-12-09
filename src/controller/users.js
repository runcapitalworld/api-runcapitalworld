import sendEmail from '../infra/email/sendEmail.js'
import service from '../services/users.js'

export const create = async (req, res, next) => {
    try {
        const result = await service.create(req.body)
        await sendEmail(result)
        const data = {
            name: result.name,
            photo: result?.photo,
            email: result.email,
            typeAccount: result.typeAccount,
            id: result._id
        }
        return res.json(data)
    } catch (error) {
        return next(error)
    }
}

export const invite = async (req, res, next) => {
    try {
        const result = await service.invite(req.body)
        await sendEmail(result)
        return res.json(result)
    } catch (error) {
        return next(error)
    }
}

export const recoverPassword = async (req, res, next) => {
    try {
        const result = await service.recoverPassword(req.body)
        await sendEmail({ ...result, recoverPassword: true })
        const data = {
            name: result.name,
            email: result.email,
            typeAccount: result.typeAccount,
            id: result._id
        }
        return res.json(data)
    } catch (error) {
        return next(error)
    }
}

export const validate = async (req, res, next) => {
    try {
        await service.validate(req.body)
        return res.json({ message: 'Usuário ativado com sucesso' })
    } catch (error) {
        return next(error)
    }
}

export const login = async (req, res, next) => {
    try {
        const result = await service.login(req.body)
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
        const users = await service.search({ ...req.query, organizations: req.organizations })
        return res.json(users)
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


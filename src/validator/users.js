import InvalidParameterException from '../middlewares/exceptions/InvalidParameterException.js'
import { z } from 'zod'

const createSchema = z.object({    
    name: z.string({ message: 'Nome obrigatório. Por favor, insira nome válido.' }),
    email: z.string().email({ message: 'E-mail inválido. Por favor, insira um e-mail válido.' }),
    typeAccount: z.string().optional(),
    photo: z.string().optional(),
}).strict()

const inviteSchema = z.object({    
    name: z.string({ message: 'Nome obrigatório. Por favor, insira nome válido.' }),
    email: z.string().email({ message: 'E-mail inválido. Por favor, insira um e-mail válido.' }),
    codeOrganization: z.string(),
    typeAccount: z.string().optional()
}).strict()

const recoverPasswordSchema = z.object({    
    email: z.string().email({ message: 'E-mail inválido. Por favor, insira um e-mail válido.' }),
}).strict()

const validateSchema = z.object({
    email: z.string().email({ message: 'E-mail inválido. Por favor, insira um e-mail válido.' }),
    activeCode: z.string({ message: 'O código de ativação não pode estar vazio.' }),
    password: z.string().regex(
        /^(?=.*[a-z])(?=.*[A-Z])[A-Za-z\d@$!%*?&]{6,}$/,
        { message: 'A senha deve ter pelo menos 6 caracteres, incluindo uma letra maiúscula, uma letra minúscula e um número.' }
    )
}).strict()

const loginSchema = z.object({    
    email: z.string().email({ message: 'E-mail inválido. Por favor, insira um e-mail válido.' }),
    password: z.string()
}).strict()

const updateSchema = z.object({ 
    id: z.string().uuid(),  
    name: z.string().optional(), 
    email: z.string().email({ message: 'E-mail inválido. Por favor, insira um e-mail válido.' }).optional(),
    typeAccount: z.string(),
    photo: z.string().optional(),
}).strict()

const removeSchema = z.object({    
    id: z.string().uuid(),
}).strict()

const searchSchema = z.object({ 
    id: z.string().uuid().optional(),    
    name: z.string().optional(),
    email: z.string().email().optional(),
    idOrganization: z.string().uuid().optional(),
    idDepartments: z.string().uuid().optional(),
}).strict()

export const create = (req, res, next) => {
    try {
        createSchema.parse(req.body)
        next()
    } catch (error) {
        throw new InvalidParameterException(JSON.stringify(`Parâmetros incorretos: ${error?.issues?.map( ({ message }) => message)}` ))
    }
}

export const invite = (req, res, next) => {
    try {
        inviteSchema.parse(req.body)
        next()
    } catch (error) {
        throw new InvalidParameterException(JSON.stringify(`Parâmetros incorretos: ${error?.issues?.map( ({ message }) => message)}` ))
    }
}

export const recoverPassword = (req, res, next) => {
    try {
        recoverPasswordSchema.parse(req.body)
        next()
    } catch (error) {
        throw new InvalidParameterException(JSON.stringify(`Parâmetros incorretos: ${error?.issues?.map( ({ message }) => message)}` ))
    }
}

export const validate = (req, res, next) => {
    try {
        validateSchema.parse(req.body)
        next()
    } catch (error) {
        throw new InvalidParameterException(JSON.stringify(`Parâmetros incorretos: ${error?.issues?.map( ({ message }) => message)}` ))
    }
}

export const login = (req, res, next) => {
    try {
        loginSchema.parse(req.body)
        next()
    } catch (error) {
        throw new InvalidParameterException(JSON.stringify(`Parâmetros incorretos: ${error?.issues?.map( ({ message }) => message)}` ))
    }
}

export const update = (req, res, next) => {
    try {
        updateSchema.parse({ ...req.body, ...req.params } )
        next()
    } catch (error) {
        throw new InvalidParameterException(JSON.stringify(`Parâmetros incorretos: ${error?.issues?.map( ({ message }) => message)}` ))
    }
}

export const remove = (req, res, next) => {
    try {
        removeSchema.parse(req.params)
        next()
    } catch (error) {
        throw new InvalidParameterException(JSON.stringify(`Parâmetros incorretos: ${error?.issues?.map( ({ message }) => message)}` ))
    }
}

export const search = (req, res, next) => {
    try {
        searchSchema.parse(req.query)
        next()
    } catch (error) {
        throw new InvalidParameterException(JSON.stringify(`Parâmetros incorretos: ${error?.issues?.map( ({ message }) => message)}` ))
    }
}

export default { validate, create, invite, remove, update, search, login, recoverPassword }
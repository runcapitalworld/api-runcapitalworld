import InvalidParameterException from '../middlewares/exceptions/InvalidParameterException.js'
import { z } from 'zod'

const createSchema = z.object({ 
    idEvent: z.string().uuid(),
    idDepartment: z.string().uuid(),
    idOrganization: z.string().uuid().optional(),
    volunteers: z.array(
        z.object({
            id: z.string().uuid(),
            functions: z.array(z.string().uuid())
        })
    )
}).strict()

const updateSchema = z.object({ 
    id: z.string().uuid().optional(),
    status: z.enum(['accepted', 'declined', 'pending'])
}).strict()

const removeSchema = z.object({    
    id: z.string(),
}).strict()

const searchSchema = z.object({ 
    id: z.string().optional(),    
    idEvent: z.string().optional(),    
    idDepartment: z.string().uuid().optional(),    
    idOrganization: z.string().uuid().optional(),    
    volunteerId: z.string().uuid().optional(), 
    volunteerStatus: z.enum(['accepted', 'declined', 'pending']).optional()
}).strict()

export const create = (req, res, next) => {
    try {
        createSchema.parse(req.body)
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

export default { create, remove, update, search, }
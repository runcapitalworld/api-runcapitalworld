import DataAlreadyExistsException from '../middlewares/exceptions/DataAlreadyExistsException.js'
import DataNotFoundException from '../middlewares/exceptions/DataNotFoundException.js'
import UUID from 'uuid-mongodb'
import UnprocessableEntity from '../middlewares/exceptions/UnprocessableEntity.js'
import { Users } from './models/users.js'
import bcrypt from 'bcrypt'
import generateNumber from '../infra/generate/randomNumber.js'
import { generatePassword } from '../infra/generate/generatePassword.js'
import { generateToken } from './generationToken.js'

const validate = async usersData => {
    
    const usersExists = await Users.findOne({
        email: usersData.email.toLowerCase().trim()
    })

    if (!usersExists) {
        throw new DataNotFoundException(`Email inválido: ${usersData.email}`)
    }

    if(usersExists.activeCode !== usersData.activeCode) {
        throw new DataNotFoundException('Código de ativação inválido')
    }

    const userActive = {
        isActive: true,
        password: await generatePassword(usersData.password),
        activeAt: new Date(),
        activeCode: await generateNumber(6)
    }
      
    await Users.updateOne(
        { _id: usersExists.id }, 
        { $set: userActive } 
    )

    return true
}

const login = async usersData => {
    
    const usersExists = await Users.aggregate(
        [
            {
                $match: { email: usersData.email.toLowerCase().trim() }
            }
        ]
        
    )

    if (usersExists.length === 0) {
        throw new DataNotFoundException(`Usuário não localizado: ${usersData.email}`)
    }

    if (!usersExists[0].isActive) {
        throw new DataAlreadyExistsException(`Conta não validada, favor validar sua conta: ${usersData.email}`)
    }
    
    const match = await bcrypt.compare(usersData.password, usersExists[0].password)
    if (!match) throw new UnprocessableEntity('Senha inválida.')
    
    const token = await generateToken(usersExists[0]._id)
      
    return token
    
}

const create = async usersData => {
    
    const usersExists = await Users.findOne({
        email: usersData.email
    })

    if (usersExists) {
        throw new DataAlreadyExistsException(`Erro email já cadastrado: ${usersData.email}`)
    }

    let newUser = {
        ...usersData,
        name: usersData.name.toLowerCase().trim(),
        email: usersData.email.toLowerCase().trim(),
        activeCode: await generateNumber(6),
        photo: usersData?.photo
    }
      
    const users = new Users(newUser)
    await users.save()
    return users.toJSON()
}

const invite = async usersData => {

    const usersExists = await Users.findOne({
        email: usersData.email
    })

    if (usersExists) {
        throw new DataAlreadyExistsException(`Erro email já cadastrado: ${usersData.email}`)
    }

    let newUser = {
        ...usersData,
        name: usersData.name.toLowerCase().trim(),
        email: usersData.email.toLowerCase().trim(),
        activeCode: await generateNumber(6)
    }
      
    const users = new Users(newUser)

    await users.save()

    return users.toJSON()
}

const recoverPassword = async usersData => {
    
    // Verificar se já existe um registro com os mesmos dados
    const usersExists = await Users.findOne({
        email: usersData.email
    }).lean()

    if (!usersExists) {
        throw new DataNotFoundException(`Email não localizado: ${usersData.email}`)
    }

    return usersExists
}

const search = async usersData => {

    const filters = []
    
    filters.push(
        {
            $match: {
                isActive: true
            }
        }
    )

    if (usersData?.idDepartments) filters.push(
        {
            $lookup: {
                from: 'departments',
                localField: '_id',
                foreignField: 'idUsers',
                as: 'departments'
            }
        },
        {
            $unwind: '$departments'
        },
        {
            $match: {
                'departments._id': UUID.from(usersData?.idDepartments)
            }
        }
    )

    if (usersData?.email) filters.push(
        {
            $match: {
                email: usersData.email 
            }
        }
    )

    if (usersData?.name) filters.push(
        {
            $match: {
                name: { $regex: new RegExp(usersData.name, 'i') }
            }
        }
    )

    if (usersData?.id) filters.push(
        {
            $match: {
                _id: UUID.from(usersData.id)
            }
        }
    )

    if(filters.length === 0) {
        filters.push(
            {
                $match: {
                    idOrganization: UUID.from(usersData.organizations[0].id)
                }
            }
        )
    }
    
    filters.push(
        {
            $project: {
                _id: 1,
                name: 1,
                email: 1,
                isActive: 1,
                createdAt: 1,
                activeAt: 1,
                typeAccount : 1,
                photo : 1,
            }
        }
    )

    const users = await Users.aggregate(filters)

    if (users.length === 0) {
        throw new DataNotFoundException('Usuário não localizado')
    }
    
    const resultUsers = users.map( user => {
        return {
            _id: user._id,
            name: user.name,
            email: user.email,
            isActive:   user.isActive,
            createdAt: user.createdAt,
            activeAt:  user.activeAt,
            typeAccount: user.typeAccount,
            photo : user?.photo,
            organizations: user.organizations.map(organization => {
                return {
                    name: organization.name,
                    id: UUID.from(organization._id).toString(),
                }
            })
        }
    })
    return resultUsers
}

const update = async usersData => {

    const users = await Users.findOne({ _id: usersData.id })

    if (!users) {
        throw new DataNotFoundException('Usuário não localizado')
    }

    if(usersData?.name) usersData.name = usersData.name.toLowerCase().trim()
    if(usersData?.email) usersData.email = usersData.email.toLowerCase().trim()
        
    await Users.updateOne(
        { _id: usersData.id }, 
        { $set: usersData } 
    )
    delete usersData.password
    return usersData

}

export const remove = async id => {

    let users = await Users.findOne({ _id: id })

    if (!users) {
        throw new DataNotFoundException('Usuário não localizado')
    } 

    await Users.deleteOne({ _id: id })
    users = users.toJSON()
    delete users.password
    return users

}

export default { create, invite, search, remove, update, validate, login, recoverPassword }
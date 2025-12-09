import UUID from 'uuid-mongodb'
import { Users } from './models/users.js'
import jwt from 'jsonwebtoken'

export const generateToken = async userId => {

    const usersExists = await Users.aggregate(
        [
            {
                $match: { _id:  userId }
            },
            {
                $lookup: {
                    from: 'organizations', 
                    localField: 'organizations',
                    foreignField: '_id',
                    as: 'organizationDetails'
                }
            }
        ]
        
    )

    const userForToken = {
        idUser: usersExists[0]._id,
        name: usersExists[0].name,
        email: usersExists[0].email,
        typeAccount: usersExists[0].typeAccount,
        organizations: usersExists[0]?.organizationDetails?.map(organization => {
            return {
                name: organization.name,
                id: UUID.from(organization._id).toString(),
            }
        }),
    }
    
    const token = jwt.sign(
        userForToken,
        process.env.KEY_TOKEN_JWT,
        { expiresIn: process.env.EXPIRES_IN }
    )
      
    return { token }
}

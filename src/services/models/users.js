import UUID from 'uuid-mongodb'
import mongoose from 'mongoose'

const usersSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    typeAccount: { type: String, required: true },
    activeCode: { type: String, required: true },
    _id: { type: 'UUID', default: () => UUID.v4() },
    isActive: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
    password: { type: String, required: false },
    photo: { type: String, required: false },
    activeAt: { type: Date, required: false },
    organizations: { type: Array, default: [] },
})

usersSchema.methods.toJSON = function () {
    const obj = this.toObject()
    obj._id = UUID.from(obj._id).toString() 
    return obj
}

const Users = mongoose.model('users', usersSchema)

export { Users }

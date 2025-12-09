import UUID from 'uuid-mongodb'
import mongoose from 'mongoose'

const volunteerSchema = new mongoose.Schema({
    id: { type: 'UUID', required: true }, 
    functions: { type: ['UUID'], required: true },
    status: { type: String, default: 'pending' } 
}, { _id: false })

const leadsSchema = new mongoose.Schema({
    _id: { type: 'UUID', default: () => UUID.v4() },
    idEvent: { type: 'UUID', required: true },    
    idDepartment: { type: 'UUID', required: true },    
    volunteer: { type: volunteerSchema, required: true },    
    idOrganization: { type: 'UUID', required: true },    
    createdAt: { type: Date, default: Date.now },
})

leadsSchema.methods.toJSON = function () {
    const obj = this.toObject()
    obj._id = UUID.from(obj._id).toString()  
    obj.idOrganization = UUID.from(obj.idOrganization).toString()  
    obj.idDepartment = UUID.from(obj.idDepartment).toString()  
    obj.idEvent = UUID.from(obj.idEvent).toString()  
    obj.volunteer.id = UUID.from(obj.volunteer.id).toString()  
    obj.volunteer.functions = obj?.volunteer?.functions?.map(id => UUID.from(id).toString())  
    return obj
}

const Leads = mongoose.model('leads', leadsSchema)

export { Leads }

import DataAlreadyExistsException from '../middlewares/exceptions/DataAlreadyExistsException.js'
import DataNotFoundException from '../middlewares/exceptions/DataNotFoundException.js'
import { Leads } from './models/leads.js'
import UUID from 'uuid-mongodb'

const create = async leadsData => {
      
    const leadsExists = await Leads.findOne({
        idEvent: UUID.from(leadsData.idEvent),
        idDepartment: UUID.from(leadsData.idDepartment)        
    })
    
    if (leadsExists) {
        throw new DataAlreadyExistsException(`Escala já cadastrada para esse evento: ${leadsData.idEvent}`)
    }
    const idOrganization = leadsData?.idOrganization ? leadsData.idOrganization : leadsData.organizations[0].id
    delete leadsData.organizations

    for (let i = 0; i < leadsData.volunteers.length; i++) {        
        const leadsEvents = {
            idEvent: leadsData.idEvent,
            idDepartment: leadsData.idDepartment,
            idOrganization,
            volunteer: {
                id: leadsData.volunteers[i].id,
                functions: leadsData.volunteers[i].functions
            }
        }            
        const events = new Leads(leadsEvents)    
        await events.save()
    }
    return { message: 'Escala cadastrada com sucesso!' }
    
}

const search = async leadsData => {
    
    const filters = []
    if (leadsData?._id) filters.push(
        {
            $match: {
                _id: UUID.from(leadsData._id)
            }
        }
    )
    if (leadsData?.idEvent) filters.push(
        {
            $match: {
                idEvent: UUID.from(leadsData.idEvent)
            }
        }
    )
    if (leadsData?.idDepartment) filters.push(
        {
            $match: {
                idDepartment: UUID.from(leadsData.idDepartment) 
            }
        }
    )
    if (leadsData?.volunteerId) filters.push(
        {
            $match: {
                'volunteer.id': UUID.from(leadsData.volunteerId)
            }
        }
    )
    if (leadsData?.volunteerStatus) filters.push(
        {
            $match: {
                'volunteer.status': leadsData.volunteerStatus
            }
        }
    )
    if(filters.length === 0) {
        filters.push(
            {
                $match: {
                    idOrganization: UUID.from( leadsData.organizations[0].id)
                }
            }
        )
    }
    
    filters.push({
        $lookup: {
            from: 'events', 
            let: { eventId: '$idEvent' }, 
            pipeline: [
                {
                    $match: {
                        $expr: {
                            $eq: ['$_id', '$$eventId'] 
                        }
                    }
                }
            ],
            as: 'eventDetails'
        }
    })

    filters.push({
        $lookup: {
            from: 'departments', 
            let: { departmentId: '$idDepartment' },
            pipeline: [
                {
                    $match: {
                        $expr: {
                            $eq: ['$_id', '$$departmentId']
                        }
                    }
                },
                {
                    $project: {
                        idOrganization: 0,
                        __v: 0
                    }
                }
            ],
            as: 'departmentDetails'
        }
    })

    filters.push({
        $lookup: {
            from: 'functions',
            localField: 'volunteer.functions',
            foreignField: '_id',
            as: 'volunteerFunctions'
        }
    })

    filters.push({
        $lookup: {
            from: 'organizations', 
            localField: 'idOrganization',
            foreignField: '_id',
            as: 'organizationDetails'
        }
    })

    filters.push({
        $project: {
            'eventDetails.idOrganization': 0, 
            'eventDetails.idDepartments': 0, 
            'volunteerFunctions.idDepartments':0,
            'organizationDetails._id': 0

        } 
    })

    filters.push({
        $addFields: {
            eventDetails: { $arrayElemAt: ['$eventDetails', 0] }, 
            organizationDetails: { $arrayElemAt: ['$organizationDetails', 0] },

        }
    })

    filters.push( 
        {
            $lookup: {
                from: 'activities',
                localField: 'volunteer.functions',
                foreignField: 'idFunction',
                as: 'activities'
            }
        }
    )

    const leads = await Leads.aggregate(filters)

    if (Leads.length === 0) {
        throw new DataNotFoundException('Escala não localizada')
    }
    return leads
}

const update = async leadsData => {

    const leads = await Leads.findOne({ _id: leadsData.id })

    if (!leads) {
        throw new DataNotFoundException('Evento não localizado')
    }
        
    await Leads.updateOne(
        { _id: leadsData.id }, 
        { $set: { 'volunteer.status' : leadsData.status }             
        } 
    )
     
    return leadsData
}

export const remove = async id => {

    const leads = await Leads.findOne({ _id: id })
    if (!leads) {
        throw new DataNotFoundException('Escala não localizada')
    } 
    await Leads.deleteOne({ _id: id })
    return leads
}

export default { create, search, remove, update, }
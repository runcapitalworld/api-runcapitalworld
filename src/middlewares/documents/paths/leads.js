export default
{
    '/leads': {
        post: {
            summary: 'Create leads',
            description: 'Create a new leads',
            tags: ['Leads'],
            parameters: [
                {
                    in: 'body',
                    name: 'body',
                    description: 'Create a new leads',
                    required: true,
                    schema: {
                        type: 'object',
                        properties: {
                            idEvent: {
                                type: 'string',
                                format: 'uuid',
                                description: 'id Event',
                                required: true
                            },
                            idDepartment: {
                                type: 'string',
                                format: 'uuid',
                                description: 'id department',
                                required: true
                            },
                            idOrganization: {
                                type: 'string',
                                format: 'uuid',
                                description: 'id organization',
                                required: false
                            },
                            volunteers: {
                                type: 'array',
                                items: {
                                    type: 'object',
                                    required: true,
                                    description: 'volunteer',
                                    properties: {
                                        id: {
                                            type: 'string',
                                            format: 'uuid',
                                            description: 'id organization',
                                            required: true
                                        },
                                        functions: {
                                            type: 'array',
                                            items: {
                                                type: 'string',
                                                format: 'uuid',
                                                required: true
                                            },
                                            description: 'Array of functions IDs (must be valid UUIDs)',
                                            required: false
                                        },
                                    }
                                },
                                description: 'Array of functions IDs (must be valid UUIDs)',
                                required: false
                            }
                                                   
                        }
                    }
                }
            ],
            responses: {
                200: {
                    description: 'Create leads successfully'
                },
                400: {
                    description: 'Invalid parameters.'
                },
                409: {
                    description: 'monitoring exists'
                },
                500: {
                    description: 'Internal server Error'
                }
            }
        },
        get: {
            summary: 'Search All leads',
            description: 'Search all leads',
            tags: ['Leads'],
            parameters: [
                {
                    name: 'id',
                    in: 'query',
                    required: false,
                    type: 'string'
                },
                {
                    name: 'idEvent',
                    in: 'query',
                    required: false,
                    type: 'string'
                },
                {
                    name: 'idDepartment',
                    in: 'query',
                    required: false,
                    type: 'string'
                },
                {
                    name: 'idOrganization',
                    in: 'query',
                    required: false,
                    type: 'string'
                },
                {
                    name: 'volunteerId',
                    in: 'query',
                    required: false,
                    type: 'string',
                    format: 'uuid'
                },
                {
                    name: 'volunteerStatus',
                    in: 'query',
                    required: false,
                    type: 'string',
                    enum: ['pending', 'approved', 'rejected']
                }
            ],
            responses: {
                200: {
                    description: 'Search leads successfully'
                },
                400: {
                    description: 'Invalid parameters.'
                },
                404: {
                    description: 'Not Found'
                },
                500: {
                    description: 'Internal server Error'
                }
            }
        },
        put: {
            summary: 'Update leads',
            description: 'Update leads',
            tags: ['Leads'],
            parameters: [
                {
                    in: 'body',
                    name: 'body',
                    description: 'Update leads',
                    required: true,
                    schema: {
                        type: 'object',
                        properties: {
                            id: {
                                type: 'string',
                                required: true
                            },
                            status: {
                                type: 'string',
                                enum: ['pending', 'approved', 'rejected'],
                                required: true
                            }
                        }
                    }
                }
            ],
            responses: {
                200: {
                    description: 'Update leads successfully'
                },
                400: {
                    description: 'Invalid parameters.'
                },
                500: {
                    description: 'Internal server Error'
                }
            }
        },

    },

    '/leads/{id}': {
        delete: {
            summary: 'Delete leads',
            description: 'Delete leads',
            tags: ['Leads'],
            parameters: [
                {
                    name: 'id',
                    in: 'path',
                    required: true,
                    type: 'string'
                },
            ],
            responses: {
                200: {
                    description: 'Delete leads successfully'
                },
                400: {
                    description: 'Invalid parameters.'
                },
                500: {
                    description: 'Internal server Error'
                }
            }
        },
    },
    
}

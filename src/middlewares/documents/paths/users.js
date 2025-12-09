export default
{
    '/users': {
        post: {
            summary: 'Create user',
            description: 'Create user',
            tags: ['Users'],
            parameters: [
                {
                    in: 'body',
                    name: 'body',
                    description: 'Create a new user',
                    required: true,
                    schema: {
                        type: 'object',
                        properties: {
                            name: {
                                type: 'string',
                                required: true
                            },
                            email: {
                                type: 'string',
                                required: true
                            },
                            typeAccount: {
                                type: 'string',
                                required: false
                            },
                            photo: {
                                type: 'string',
                                required: false
                            }
                        }
                    }
                }
            ],
            responses: {
                200: {
                    description: 'Create user successfully'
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
            summary: 'Search All users',
            description: 'Search all users',
            tags: ['Users'],
            parameters: [
                {
                    name: 'name',
                    in: 'query',
                    required: false,
                    type: 'string'
                },
                {
                    name: 'email',
                    in: 'query',
                    required: false,
                    type: 'string'
                },
                {
                    name: 'id',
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
                    name: 'idDepartments',
                    in: 'query',
                    required: false,
                    type: 'string'
                },
            ],
            responses: {
                200: {
                    description: 'Search users successfully'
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
            summary: 'Update user',
            description: 'Update user',
            tags: ['Users'],
            parameters: [
                {
                    in: 'body',
                    name: 'body',
                    description: 'Update user',
                    required: true,
                    schema: {
                        type: 'object',
                        properties: {
                            id: {
                                type: 'string',
                                required: true
                            },
                            name: {
                                type: 'string',
                                required: false
                            },
                            email: {
                                type: 'string',
                                required: false
                            },
                            typeAccount: {
                                type: 'string',
                                required: false
                            },
                            photo: {
                                type: 'string',
                                required: false
                            }
                        }
                    }
                }
            ],
            responses: {
                200: {
                    description: 'Update user successfully'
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
    '/users/invite': {
        post: {
            summary: 'Create user invite',
            description: 'Create user invite',
            tags: ['Users'],
            parameters: [
                {
                    in: 'body',
                    name: 'body',
                    description: 'Create a new user invite',
                    required: true,
                    schema: {
                        type: 'object',
                        properties: {
                            name: {
                                type: 'string',
                                required: true
                            },
                            email: {
                                type: 'string',
                                required: true
                            },
                            typeAccount: {
                                type: 'string',
                                required: false
                            },
                            codeOrganization: {
                                type: 'string',
                                required: true
                            }
                        }
                    }
                }
            ],
            responses: {
                200: {
                    description: 'Create user invite successfully'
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
    },
    '/users/{id}': {
        delete: {
            summary: 'Delete user',
            description: 'Delete user',
            tags: ['Users'],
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
                    description: 'Delete user successfully'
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
    '/users/validate': {
        post: {
            summary: 'Validate user',
            description: 'Validate user',
            tags: ['Users'],
            parameters: [
                {
                    in: 'body',
                    name: 'body',
                    description: 'Validate a user',
                    required: true,
                    schema: {
                        type: 'object',
                        properties: {
                            email: {
                                type: 'string',
                                required: true
                            },
                            activeCode: {
                                type: 'string',
                                required: true
                            },
                            password: {
                                type: 'string',
                                description: 'Password must be at least 6 characters long, containing at least 1 uppercase letter and 1 lowercase letter.',
                                required: true
                            }
                        }
                    }
                }
            ],
            responses: {
                200: {
                    description: 'Validate user successfully'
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
    },
    '/login': {
        post: {
            summary: 'Login user',
            description: 'Login user',
            tags: ['Users'],
            parameters: [
                {
                    in: 'body',
                    name: 'body',
                    description: 'Login user',
                    required: true,
                    schema: {
                        type: 'object',
                        properties: {
                            email: {
                                type: 'string',
                                required: true
                            },
                            password: {
                                type: 'string',
                                required: true
                            }
                        }
                    }
                }
            ],
            responses: {
                200: {
                    description: 'Login user successfully'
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
    },
    '/recoverPassword': {
        post: {
            summary: 'recover Password',
            description: 'recover Password',
            tags: ['Users'],
            parameters: [
                {
                    in: 'body',
                    name: 'body',
                    description: 'recover Password',
                    required: true,
                    schema: {
                        type: 'object',
                        properties: {
                            email: {
                                type: 'string',
                                required: true
                            }
                        }
                    }
                }
            ],
            responses: {
                200: {
                    description: 'recover Password user successfully'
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
    }

}

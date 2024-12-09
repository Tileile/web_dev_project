const swaggerJsdoc = require("swagger-jsdoc");

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "API Documentation",
            version: "1.0.0",
        },
        components: {
            schemas: {
                Item: {
                    type: 'object',
                    properties: {
                        id: {
                            type: 'string'
                        },
                        seller_id: {
                            type: 'string'
                        },
                        seller_name: {
                            type: 'string'
                        },
                        title: {
                            type: 'string'
                        },
                        description: {
                            type: 'string'
                        },
                        price: {
                            type: 'number'
                        },
                        condition: {
                            type: 'string'
                        },
                        region: {
                            type: 'string'
                        },
                        city: {
                            type: 'string'
                        },
                        mainCategory: {
                            type: 'string'
                        },
                        subCategory1: {
                            type: 'string'
                        },
                        subCategory2: {
                            type: 'string'
                        },
                        images: {
                            type: 'array',
                            items: {
                                type: 'string'
                            }
                        },
                        views: {
                            type: 'number'
                        },
                        tags: {
                            type: 'array',
                            items: {
                                type: 'string'
                            }
                        }
                    },
                    required: [
                        'seller_id',
                        'seller_name',
                        'title',
                        'description',
                        'price',
                        'condition',
                        'region',
                        'city',
                        'mainCategory'
                    ]
                },
                Location: {
                    type: 'object',
                    properties: {
                        name: {
                            type: 'string',
                            description: 'Region name'
                        },
                        cities: {
                            type: 'array',
                            items: {
                                type: 'string'
                            },
                            description: 'Array of cities'
                        }
                    },
                    required: ['name', 'cities']
                },
                Category: {
                    type: 'object',
                    properties: {
                        name: {
                            type: 'string',
                            description: 'Category name'
                        },
                        subcategories: {
                            type: 'array',
                            items: {
                                type: 'object',
                                properties: {
                                    name: {
                                        type: 'string',
                                        description: 'Subcategory name'
                                    },
                                    subcategories: {
                                        type: 'array',
                                        items: {
                                            $ref: '#/components/schemas/Category'
                                        }
                                    }
                                }
                            },
                            description: 'Array of subcategories'
                        }
                    },
                    required: ['name']
                },
                User: {
                    type: 'object',
                    properties: {
                        username: {
                            type: 'string',
                            required: true
                        },
                        hashedPassword: {
                            type: 'string',
                            required: true
                        },
                        email: {
                            type: 'string',
                            required: true
                        },
                        phone: {
                            type: 'string',
                            required: true
                        },
                        city: {
                            type: 'string',
                            required: true
                        },
                        region: {
                            type: 'string',
                            required: true
                        },
                        fullName: {
                            type: 'string',
                            required: true
                        }
                    }
                }
            },

        },
  

    },
    apis: ["./routes/*.js"], // Path to the API route files
};

const swaggerSpec = swaggerJsdoc(options);
module.exports = swaggerSpec;

import type { OpenAPIV3_1 } from 'openapi-types';

import { HEALTH_MESSAGE } from '../../dtos/HealthDto.js';

/** Schemas of the Health Check, to be merged into `components.schemas`. */
export const healthSchemas: Record<string, OpenAPIV3_1.SchemaObject> = {
  HealthDto: {
    type: 'object',
    required: ['message'],
    properties: {
      message: {
        type: 'string',
        description: 'Human readable status of the API.',
        examples: [HEALTH_MESSAGE],
      },
    },
  },
};

/** Paths of the Health Check, relative to the server URL of the document. */
export const healthPaths: OpenAPIV3_1.PathsObject = {
  '/health': {
    get: {
      operationId: 'getHealth',
      tags: ['Health'],
      summary: 'Health Check',
      description:
        'Tells whether the API process is serving requests. It does not check the database or the engine.',
      responses: {
        '200': {
          description: 'The API is up.',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/HealthDto' },
              example: { message: HEALTH_MESSAGE },
            },
          },
        },
      },
    },
  },
};

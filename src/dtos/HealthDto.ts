/**
 * Message of a healthy API. It is part of the public contract, so it must not be reworded.
 */
export const HEALTH_MESSAGE = 'System is up and running smoothly; grab a mug, the coffee is hot.';

/**
 * Response body of `GET /api/health`.
 */
export interface HealthDto {
  /** Human readable status of the API. */
  readonly message: string;
}

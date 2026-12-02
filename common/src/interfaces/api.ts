export const errorResponseTypes = {
  'unknown-error': 500,
  'internal-server-error': 500,
  'db-transaction-error': 500,
  'not-found': 404,
  'unpredicted-internal-server-error': 500,
  'framework-error': 500,
  'invalid-data': 422,
  'invalid-user': 403,
  'no-domain-access-write': 403,
  'rate-limit-exceeded': 429,
  'no-update-path': 409
} as const;


export type ErrorResponseType = keyof typeof errorResponseTypes;

export interface ErrorResponseBase<T> {
  readonly type: T;
  readonly params?: string[];
  readonly debug?: string[];
}

export type ErrorResponse = ErrorResponseBase<ErrorResponseType>;

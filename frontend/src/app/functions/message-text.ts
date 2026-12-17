import {AppMessageType} from '../interfaces/error';

export const messageTexts: {[key in AppMessageType]: string} = {
  'invalid-data':  `Invalid Data`,
  'successful-created': 'Successfully Created Concept',
  'successful-updated': 'Successfully Updated Concept',
  'framework-error': `Server Error`,
  'internal-server-error': 'Internal Server Error',
  'not-found': `Not Found`,
  'script-error': `Internal Error`,
  'unknown-error': `Unknown Error`,
  'unknown-http-error': `Network Error`,
  'unpredicted-internal-server-error': `Internal Server Error`,
  'db-transaction-error': `Could not store in DB`,
  'invalid-user': `Invalid user`,
  'no-domain-access-write': `No write access to domain`,
  'kc-not-reachable': `Identity Provider is not reachable. Login impossible.`,
  'rate-limit-exceeded': `Rate Limit Exceeded. Try smaller search request or wait some time.`,
  'no-write-access': `Writing not allowed on this item.`
};


import {AppMessage, AppMessageType, appMessageTypes} from '../interfaces/error';
import {AppError} from '../../classes/app-error';

export const isAppMessageType = (thing: unknown): thing is AppMessageType =>
  (typeof thing === 'string') && (thing in appMessageTypes);

export const isAppMessage = (thing: unknown): thing is AppMessage =>
  (typeof thing === 'object') && (thing != null)
  && ('type' in thing) && isAppMessageType(thing.type)
  && ((!('params' in thing)) || (Array.isArray(thing.params) && thing.params.every(e => typeof e === 'string')))
  && ((!('debug' in thing)) || (Array.isArray(thing.debug) && thing.debug.every(e => typeof e === 'string')));


export const isAppError = (thing: unknown): thing is AppError =>
  (thing instanceof Error)
  && ('type' in thing) && isAppMessageType(thing.type)
  && ((!('params' in thing)) || (Array.isArray(thing.params) && thing.params.every(e => typeof e === 'string')))
  && ((!('debug' in thing)) || (Array.isArray(thing.debug) && thing.debug.every(e => typeof e === 'string')));

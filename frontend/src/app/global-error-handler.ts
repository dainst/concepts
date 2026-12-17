import {ErrorHandler, Injectable} from '@angular/core';
import {MessageService} from './services/message.service';
import {AppMessage, AppMessageType} from './interfaces/error';
import {HttpErrorResponse} from '@angular/common/http';
import {errorResponseTypes} from 'concepts-common/interfaces/api';
import {isAppMessage, isAppMessageType} from './functions/error.typeguards';
import {AppError} from '../classes/app-error';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  constructor(
    private readonly ms: MessageService
  ) {}

  static convertError(error: unknown): AppMessage {
    console.log('ui', error);
    if (isAppMessage(error)) return error;

    if (error instanceof Error) {
      // we found a generic error

      if (('cause' in error) && (error.cause instanceof HttpErrorResponse)) {
        // and it's caused by an api error and wrapped maybe by rxResource or so
        return this.convertError(error.cause);
      }

      // we found a thrown AppError
      if (error instanceof AppError) {
        return {
          type: error.type,
          params: error.params,
          debug: error.debug
        };
      }

      // @ts-ignore
      const deb = String(error.constructor);
      return {
        type: 'script-error',
        params: ['!', error.message, deb],
        debug: error.stack ? error.stack.split('\n') : []
      };
    }

    if (error instanceof HttpErrorResponse) {
      // we found an api or http error
      let type: AppMessageType = 'unknown-http-error';
      let params: string[] = [];
      let debug: string[] = [];

      debug.push(`Status\t:\t${error.status}`);
      debug.push(`URL\t:\t${error.url}`);
      debug.push(
        ...error.headers.keys()
          .flatMap(key => (error.headers.getAll(key) || []).map(v => [key, v]))
          .map(([key, value]) => `Header ${key}\t:\t${value}`)
      );

      if (('error' in error) && ('type' in error.error) && isAppMessageType(error.error.type)) {
        // we got a proper error body from backend
        type = error.error.type;
        params = error.error?.params ?? [];
        debug.push(...error.error?.debug ?? []);
      } else {
        // we got API error not from the backend but from network, traefik, or whatever
        const apiErrorTypeEntry = Object.entries(errorResponseTypes)
          .find(([_, code]) => code === error.status);
        if (apiErrorTypeEntry && isAppMessageType(apiErrorTypeEntry[0])) {
          // but we can guess the nature of the error by its code
          type = apiErrorTypeEntry[0];
          debug.push(error.message, String(error.url));
        }
      }
      return {type, params, debug};
    }

    return {
      type: 'unknown-error',
      params: [],
      debug: [JSON.stringify(error)]
    };
  }

  handleError(error: unknown): void {
    this.ms.add(GlobalErrorHandler.convertError(error));
  }
}

import {User} from '../../../common/src/interfaces/user';

export const testDataUser: {[id: string]:  User} = {
  default: {
    id: 'wendy',
    username: 'Wendy',
    name: 'Wendy Testaburger',
    email: 'wendy.testaburger@smail.sp',
    groups: ['default', 'test'],
    roles: [],
    preferredLanguage: 'eng'
  }
} as const;


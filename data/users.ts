import { env } from '../config/env';

export const users = {
  standard: { username: 'standard_user',   password: env.password },
  lockedOut: { username: 'locked_out_user', password: env.password },
  invalid:  { username: 'wrong_user',      password: 'wrong_pass' },
};
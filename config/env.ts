import 'dotenv/config';

export const env = {
  baseUrl:  process.env.BASE_URL ?? 'https://www.saucedemo.com',
  password: process.env.PASSWORD ?? 'secret_sauce',
};
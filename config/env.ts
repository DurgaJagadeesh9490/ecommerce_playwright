import 'dotenv/config';

export const env = {
  baseUrl:  process.env.BASE_URL ?? 'https://www.saucedemo.com',
  password: process.env.PASSWORD ?? 'secret_sauce',
  // where the setup project saves the logged-in session (folder is in .gitignore)
  authFile: 'playwright/.auth/user.json',
};
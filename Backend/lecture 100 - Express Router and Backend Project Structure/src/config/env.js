import dotenv from "dotenv";
dotenv.config();

const requiredVariables = ["DB_URL"];

for (let variable of requiredVariables) {
  if (!process.env[variable]) {
    throw new Error(`Missing required env: ${variable}`);
  }
}

const env = {
  PORT: Number(process.env.PORT) || 5000,
  DB_URL: process.env.DB_URL,
};

export default env;

function getRequiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export const environment = {
  uiBaseUrl: getRequiredEnv('UI_BASE_URL').replace(/\/+$/, ''),
  apiBaseUrl: getRequiredEnv('API_BASE_URL').replace(/\/+$/, ''),
};
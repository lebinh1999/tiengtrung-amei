const config = {
  '*.{ts,tsx,js,jsx,mjs,mts}': ['eslint --fix', 'prettier --write'],
  '*.{json,md,css,yml,yaml}': ['prettier --write'],
};

export default config;

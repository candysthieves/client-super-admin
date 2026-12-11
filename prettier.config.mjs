import prettierConfig from '@it-incubator/prettier-config';

/** @type {import("prettier").Config} */
const config = {
  ...prettierConfig,
  embeddedLanguageFormatting: 'off',
};

export default config;

// next.config.js
const createNextIntlPlugin = require('next-intl/plugin');

// 👇 Tell next-intl where your request.ts is
const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

module.exports = withNextIntl({
  reactStrictMode: true,
});
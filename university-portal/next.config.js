/** @type {import('next').NextConfig} */
const withNextIntl = require('next-intl/plugin')('./lib/i18n/i18n.ts');

const nextConfig = {
  reactStrictMode: true,
};

module.exports = withNextIntl(nextConfig);

/** @type {import('next').NextConfig} */
const nextConfig = {
  // 開発時にホットリロードを有効化（Dockerでの開発に必要）
  webpack: (config, { dev }) => {
    if (dev) {
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
      }
    }
    return config
  },
}

module.exports = nextConfig

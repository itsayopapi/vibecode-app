/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['@monaco-editor/react'],
  },
  images: {
    domains: ['avatars.githubusercontent.com', 'img.clerk.com'],
  },
}

module.exports = nextConfig

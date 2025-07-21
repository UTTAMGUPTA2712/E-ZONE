/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['letsenhance.io', 'cdn.pixabay.com', 'images.ctfassets.net'],
  },
  env: {
    REACT_APP_SERVER: process.env.REACT_APP_SERVER,
    REACT_APP_APIKEY: process.env.REACT_APP_APIKEY,
    REACT_APP_AUTHDOMAIN: process.env.REACT_APP_AUTHDOMAIN,
    REACT_APP_PROJECTID: process.env.REACT_APP_PROJECTID,
    REACT_APP_STORAGEBUCKET: process.env.REACT_APP_STORAGEBUCKET,
    REACT_APP_MESSAGINGSENDERID: process.env.REACT_APP_MESSAGINGSENDERID,
    REACT_APP_APPID: process.env.REACT_APP_APPID,
    REACT_APP_FIRESTROE_STORAGE_PATH: process.env.REACT_APP_FIRESTROE_STORAGE_PATH,
    REACT_APP_ADMIN_KEY: process.env.REACT_APP_ADMIN_KEY,
  },
}

module.exports = nextConfig
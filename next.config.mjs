/** @type {import('next').NextConfig} */

// GitHub Pages project site is served under /<repo>. Set basePath only in
// production builds so local `next dev` stays at the root.
const isProd = process.env.NODE_ENV === 'production';
const repo = process.env.NEXT_PUBLIC_BASE_PATH ?? 'DHWeb';

const nextConfig = {
  output: 'export',
  basePath: isProd ? `/${repo}` : '',
  assetPrefix: isProd ? `/${repo}/` : '',
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;

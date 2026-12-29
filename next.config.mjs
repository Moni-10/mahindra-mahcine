/** Static export: `npm run build` writes plain HTML files to /out, which run on normal Hostinger hosting. */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  // The page scripts in /public/js must start only once per page.
  reactStrictMode: false,
};

export default nextConfig;

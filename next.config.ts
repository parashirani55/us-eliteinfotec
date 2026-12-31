import type {NextConfig} from 'next';
import {PHASE_DEVELOPMENT_SERVER} from 'next/constants';

export default function nextConfig(phase: string): NextConfig {
  return {
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
    reactStrictMode: true,
    compress: true,
    poweredByHeader: false,
    eslint: {
      ignoreDuringBuilds: true,
    },
    typescript: {
      ignoreBuildErrors: false,
    },
    experimental: {
      optimizePackageImports: ['lucide-react', 'motion', 'gsap'],
      webpackBuildWorker: true,
      parallelServerCompiles: true,
      parallelServerBuildTraces: true,
    },
    // Allow access to remote image placeholder.
    images: {
      unoptimized: true,
      formats: ['image/avif', 'image/webp'],
      minimumCacheTTL: 86400,
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'picsum.photos',
          port: '',
          pathname: '/**', // This allows any path under the hostname
        },
        {
          protocol: 'https',
          hostname: 'lh3.googleusercontent.com',
          port: '',
          pathname: '/**',
        },
      ],
    },
    async headers() {
      const baseHeaders = [
        {
          source: '/:path*',
          headers: [
            {
              key: 'X-DNS-Prefetch-Control',
              value: 'on',
            },
          ],
        },
      ];

      if (phase !== PHASE_DEVELOPMENT_SERVER) {
        baseHeaders.push({
          source: '/_next/static/:path*',
          headers: [
            {
              key: 'Cache-Control',
              value: 'public, max-age=31536000, immutable',
            },
          ],
        });
      }

      return baseHeaders;
    },
    output: 'standalone',
    outputFileTracingExcludes: {
      '*': [
        '.next-dev/**',
        'design/**',
        'src/**',
        'node_modules/wrangler/**',
        'node_modules/firebase-tools/**',
        'node_modules/@opennextjs/**',
        'node_modules/@cloudflare/**',
        'node_modules/miniflare/**',
        'node_modules/eslint/**',
        'node_modules/eslint-config-next/**',
        'node_modules/typescript/**',
        'node_modules/@types/**',
        'node_modules/@tailwindcss/**',
        'node_modules/tailwindcss/**',
        'node_modules/postcss/**',
        'node_modules/autoprefixer/**',
        'node_modules/tw-animate-css/**',
        'node_modules/@img/**',
      ],
    },
    transpilePackages: ['motion'],
    webpack: (config, {dev, isServer}) => {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      if (dev && process.env.DISABLE_HMR === 'true') {
        config.watchOptions = {
          ignored: /.*/,
        };
      }
      if (dev && !isServer && config.output) {
        config.output.filename = (pathData: {chunk?: {name?: string}}) => {
          const name = pathData.chunk?.name;
          if (name === 'webpack' || name === 'main-app' || name === 'main' || name === 'react-refresh') {
            return 'static/chunks/[name].js';
          }
          return 'static/chunks/[name]-[contenthash:8].js';
        };
        config.output.chunkFilename = 'static/chunks/[name].[contenthash:8].js';
      }
      return config;
    },
  };
}

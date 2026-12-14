import type { NextConfig } from 'next';
import { execSync } from 'child_process';
import './src/config/env';
import { ALLOWED_ORIGIN_HOSTS } from './src/config/origins';
import packageJson from './package.json';

function detectBuildVersion(): string {
  const baseVersion = packageJson.version || '1.0.0';
  const deploymentId = process.env.VERCEL_DEPLOYMENT_ID?.trim();
  if (deploymentId) {
    return `${baseVersion}+${deploymentId}`;
  }
  const envSha = (
    process.env.VERCEL_GIT_COMMIT_SHA ||
    process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA ||
    process.env.GIT_COMMIT ||
    ''
  )
    .trim()
    .slice(0, 7);
  if (envSha) {
    return `${baseVersion}+${envSha}`;
  }
  try {
    const gitSha = execSync('git rev-parse --short HEAD', {
      stdio: ['ignore', 'pipe', 'ignore'],
      timeout: 1500,
    })
      .toString()
      .trim();
    if (gitSha) {
      return `${baseVersion}+${gitSha}`;
    }
  } catch {
    // Git not available in build environment
  }
  return baseVersion;
}

const buildVersion = detectBuildVersion();
const allowedOrigins = [...ALLOWED_ORIGIN_HOSTS];

const nextConfig: NextConfig = {
  generateBuildId: async () => buildVersion,
  env: {
    NEXT_PUBLIC_APP_VERSION: buildVersion,
  },
  allowedDevOrigins: allowedOrigins,
  experimental: {
    agentUpgrade: 'security',
    serverActions: {
      bodySizeLimit: '5mb',
      allowedOrigins,
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
    ],
  },
  headers: async () => [
    {
      source: '/:path*',
      headers: [
        {
          key: 'Strict-Transport-Security',
          value: 'max-age=63072000; includeSubDomains; preload',
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff',
        },
      ],
    },
    {
      source: '/maplibre/:path*',
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=31536000, immutable',
        },
      ],
    },
  ],
};

export default nextConfig;

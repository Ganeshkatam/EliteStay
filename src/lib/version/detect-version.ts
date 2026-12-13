import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { BASE_APP_VERSION } from '@/config/version';

export type VersionSource =
  | 'next-build-id'
  | 'vercel-deployment'
  | 'vercel-git'
  | 'git-commit'
  | 'package-json';

export interface DetectedAppVersion {
  /** Base semantic version from package.json (e.g. "1.0.0") */
  version: string;
  /** Unique build or commit identifier if detected */
  buildId: string | null;
  /** Full version string (e.g. "1.0.0+abc1234") */
  fullVersion: string;
  /** Git commit SHA if available */
  commitSha: string | null;
  /** How the version was detected */
  source: VersionSource;
}

export interface DetectVersionOptions {
  cwd?: string;
  env?: NodeJS.ProcessEnv;
  readFileSync?: (filePath: string, encoding: BufferEncoding) => string;
  existsSync?: (filePath: string) => boolean;
  getGitCommitSha?: () => string | null;
}

let cachedGitSha: string | null | undefined;

function readGitCommitSha(cwd: string): string | null {
  if (cachedGitSha !== undefined) return cachedGitSha;
  try {
    const sha = execSync('git rev-parse --short HEAD', {
      cwd,
      stdio: ['ignore', 'pipe', 'ignore'],
      timeout: 1500,
    })
      .toString()
      .trim();
    cachedGitSha = sha || null;
  } catch {
    cachedGitSha = null;
  }
  return cachedGitSha;
}

function shortSha(sha: string | undefined): string | null {
  const trimmed = sha?.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, 7);
}

/**
 * Automatically detects the running application version from build artifacts,
 * deployment metadata, git state, and package.json — without relying on
 * manual env-based version feeding.
 */
export function detectAppVersion(
  options: DetectVersionOptions = {}
): DetectedAppVersion {
  const cwd = options.cwd ?? process.cwd();
  const env = options.env ?? process.env;
  const existsSync = options.existsSync ?? fs.existsSync;
  const readFileSync = options.readFileSync ?? fs.readFileSync;
  const getGitSha = options.getGitCommitSha ?? (() => readGitCommitSha(cwd));

  const version = BASE_APP_VERSION;
  const envCommitSha =
    shortSha(env.VERCEL_GIT_COMMIT_SHA) ||
    shortSha(env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA) ||
    shortSha(env.GIT_COMMIT);

  // 1. Vercel deployment ID (matches build-time NEXT_PUBLIC_APP_VERSION)
  const deploymentId = env.VERCEL_DEPLOYMENT_ID?.trim();
  if (deploymentId) {
    return {
      version,
      buildId: deploymentId,
      fullVersion: `${version}+${deploymentId}`,
      commitSha: envCommitSha ?? getGitSha(),
      source: 'vercel-deployment',
    };
  }

  // 2. Vercel / CI Git commit SHA
  if (envCommitSha) {
    return {
      version,
      buildId: envCommitSha,
      fullVersion: `${version}+${envCommitSha}`,
      commitSha: envCommitSha,
      source: 'vercel-git',
    };
  }

  // 3. Local Git commit SHA
  const gitSha = getGitSha();
  if (gitSha) {
    return {
      version,
      buildId: gitSha,
      fullVersion: `${version}+${gitSha}`,
      commitSha: gitSha,
      source: 'git-commit',
    };
  }

  // 4. Next.js BUILD_ID (matches generateBuildId in next.config.ts)
  try {
    const buildIdPath = path.join(cwd, '.next', 'BUILD_ID');
    if (existsSync(buildIdPath)) {
      const nextBuildId = readFileSync(buildIdPath, 'utf8').trim();
      if (nextBuildId) {
        const normalizedBuildId = nextBuildId.startsWith(`${version}+`)
          ? nextBuildId.slice(version.length + 1)
          : nextBuildId;
        return {
          version,
          buildId: normalizedBuildId,
          fullVersion: `${version}+${normalizedBuildId}`,
          commitSha: envCommitSha ?? null,
          source: 'next-build-id',
        };
      }
    }
  } catch {
    // Ignore filesystem read errors in serverless/edge environments
  }

  // 5. Canonical package.json version fallback
  return {
    version,
    buildId: null,
    fullVersion: version,
    commitSha: null,
    source: 'package-json',
  };
}

import { describe, it, expect } from 'vitest';
import { BASE_APP_VERSION } from '@/config/version';
import { detectAppVersion } from '@/lib/version/detect-version';

describe('Smart Automatic Version Detection', () => {
  it('ignores static NEXT_PUBLIC_APP_VERSION env and prefers VERCEL_DEPLOYMENT_ID to match build-time injection', () => {
    const detected = detectAppVersion({
      cwd: '/app',
      env: {
        NODE_ENV: 'production',
        NEXT_PUBLIC_APP_VERSION: '0.0.1-stale',
        VERCEL_DEPLOYMENT_ID: 'dpl_123',
        VERCEL_GIT_COMMIT_SHA: 'abcdef1234567',
      },
      existsSync: () => true,
      readFileSync: () => 'next-build-xyz\n',
      getGitCommitSha: () => 'localsha',
    });

    expect(detected).toEqual({
      version: BASE_APP_VERSION,
      buildId: 'dpl_123',
      fullVersion: `${BASE_APP_VERSION}+dpl_123`,
      commitSha: 'abcdef1',
      source: 'vercel-deployment',
    });
  });

  it('falls back to VERCEL_GIT_COMMIT_SHA when deployment ID is absent', () => {
    const detected = detectAppVersion({
      env: {
        NODE_ENV: 'production',
        VERCEL_GIT_COMMIT_SHA: 'deadbeef1234',
      },
      existsSync: () => false,
      getGitCommitSha: () => null,
    });

    expect(detected).toEqual({
      version: BASE_APP_VERSION,
      buildId: 'deadbee',
      fullVersion: `${BASE_APP_VERSION}+deadbee`,
      commitSha: 'deadbee',
      source: 'vercel-git',
    });
  });

  it('falls back to local git commit SHA when deployment metadata is absent', () => {
    const detected = detectAppVersion({
      env: { NODE_ENV: 'development' },
      existsSync: () => false,
      getGitCommitSha: () => 'a1b2c3d',
    });

    expect(detected).toEqual({
      version: BASE_APP_VERSION,
      buildId: 'a1b2c3d',
      fullVersion: `${BASE_APP_VERSION}+a1b2c3d`,
      commitSha: 'a1b2c3d',
      source: 'git-commit',
    });
  });

  it('falls back to .next/BUILD_ID when deployment and git metadata are absent', () => {
    const detected = detectAppVersion({
      cwd: '/app',
      env: { NODE_ENV: 'production' },
      existsSync: () => true,
      readFileSync: () => `${BASE_APP_VERSION}+next-build-xyz\n`,
      getGitCommitSha: () => null,
    });

    expect(detected).toEqual({
      version: BASE_APP_VERSION,
      buildId: 'next-build-xyz',
      fullVersion: `${BASE_APP_VERSION}+next-build-xyz`,
      commitSha: null,
      source: 'next-build-id',
    });
  });

  it('falls back to package.json version when no build or git metadata exists', () => {
    const detected = detectAppVersion({
      env: { NODE_ENV: 'production' },
      existsSync: () => false,
      getGitCommitSha: () => null,
    });

    expect(detected).toEqual({
      version: BASE_APP_VERSION,
      buildId: null,
      fullVersion: BASE_APP_VERSION,
      commitSha: null,
      source: 'package-json',
    });
  });
});

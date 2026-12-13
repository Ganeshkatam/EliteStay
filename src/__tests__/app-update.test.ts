import { describe, it, expect } from 'vitest';
import { isNewerBuildDetected } from '@/hooks/useAppUpdate';

describe('Smart New Version Detection Banner', () => {
  it('detects when server build version differs from running client version', () => {
    expect(isNewerBuildDetected('1.0.0+abc1234', '1.0.0+def5678')).toBe(true);
    expect(isNewerBuildDetected('1.0.0', '1.0.0+def5678')).toBe(true);
  });

  it('returns false when versions match or server version is empty', () => {
    expect(isNewerBuildDetected('1.0.0+abc1234', '1.0.0+abc1234')).toBe(false);
    expect(isNewerBuildDetected('1.0.0+abc1234', ' 1.0.0+abc1234 ')).toBe(
      false
    );
    expect(isNewerBuildDetected('1.0.0+abc1234', null)).toBe(false);
    expect(isNewerBuildDetected('1.0.0+abc1234', undefined)).toBe(false);
  });
});

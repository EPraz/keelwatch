import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createDemoPostgresFixture } from './demo-postgres.fixture';

const unreachableUrl = 'postgresql://synthetic@127.0.0.1:1/synthetic?connect_timeout=2';

describe.skipIf(process.env.RUN_POSTGRES_TESTS !== 'true')(
  'Prisma migration connection',
  () => {
    let fixture: Awaited<ReturnType<typeof createDemoPostgresFixture>>;

    beforeAll(async () => {
      fixture = await createDemoPostgresFixture();
    }, 30_000);
    afterAll(() => fixture.close());

    function deployExitCode(databaseUrl: string, directUrl: string) {
      return spawnSync(
        process.execPath,
        ['scripts/prisma-cli.mjs', 'migrate', 'deploy'],
        {
          cwd: resolve(__dirname, '..'),
          env: { ...process.env, DATABASE_URL: databaseUrl, DIRECT_URL: directUrl },
          stdio: 'pipe',
          timeout: 25_000,
        },
      ).status;
    }

    it('migrates through DIRECT_URL instead of the pooled address', () => {
      expect(deployExitCode(unreachableUrl, fixture.databaseUrl)).toBe(0);
      expect(deployExitCode(fixture.databaseUrl, unreachableUrl)).toBe(1);
    }, 60_000);

    it('uses DATABASE_URL when no direct address is set', () => {
      expect(deployExitCode(fixture.databaseUrl, '')).toBe(0);
      expect(deployExitCode(unreachableUrl, '')).toBe(1);
    }, 60_000);
  },
);

import { describe, it, expect } from 'vitest';
import request from 'supertest';

import { buildTestApp } from '../../_helpers/app.js';
import { useTestDatabase } from '../../_helpers/db.js';
import { authenticate, issueApiToken } from '../../_helpers/auth.js';
import { MemberPermissionBits, UserPermissionBits } from '../../../shared/permissions/bitFlags.js';
import { seedUser } from '../../_helpers/factories/user.js';
import { getUserByEmail } from '../../../server/database/queries/user.js';
import database from '../../../server/database/connection.js';

useTestDatabase();

const adminAuth = () => authenticate({}, MemberPermissionBits.ADMINISTRATOR);

describe('GET /api/admin/users', () => {
  it('401 when unauthenticated', async () => {
    const app = await buildTestApp();
    const res = await request(app).get('/api/admin/users');
    expect(res.status).toBe(401);
  });

  it('200 returns users when authenticated', async () => {
    const app = await buildTestApp();
    const ctx = await adminAuth();
    const res = await request(app)
      .get('/api/admin/users')
      .set('Cookie', ctx.cookieHeader);
    expect(res.status).toBe(200);
    expect(res.body.users).toBeDefined();
  });

  it('rejects users without application user-management permission', async () => {
    const app = await buildTestApp();
    const ctx = await authenticate({ permission: UserPermissionBits.MANAGE_WORKSPACES });
    const res = await request(app)
      .get('/api/admin/users')
      .set('Cookie', ctx.cookieHeader);
    expect(res.status).toBe(401);
  });
});

describe('POST /api/user/permission/update', () => {
  it('lets an owner grant administrator and remove all permissions', async () => {
    const app = await buildTestApp();
    const ctx = await authenticate({ isOwner: true, permission: UserPermissionBits.ADMINISTRATOR });
    const target = await seedUser({ permission: UserPermissionBits.MANAGE_TEAM });

    for (const permission of [UserPermissionBits.ADMINISTRATOR, 0]) {
      const res = await request(app)
        .post('/api/user/permission/update')
        .set('Cookie', ctx.cookieHeader)
        .send({ email: target.email, permission });
      expect(res.status).toBe(200);
      expect((await getUserByEmail(target.email)).permission).toBe(permission);
    }
  });

  describe('application user access management', () => {
    it('approves a pending user and removes their workspace memberships', async () => {
      const app = await buildTestApp();
      const ctx = await authenticate();
      const target = await seedUser({ isVerified: false });
      const client = await database.connect();
      if (!client) throw new Error('No DB connection');
      await client('member').insert({
        email: target.email,
        workspaceId: ctx.workspace.id,
        permission: MemberPermissionBits.VIEW_MONITORS,
      });
      await issueApiToken(target.email, ctx.workspace.id);

      const approved = await request(app)
        .post('/api/user/access/approve')
        .set('Cookie', ctx.cookieHeader)
        .send({ email: target.email });
      expect(approved.status).toBe(200);
      expect((await getUserByEmail(target.email)).isVerified).toBe(1);

      const removed = await request(app)
        .post('/api/user/access/remove')
        .set('Cookie', ctx.cookieHeader)
        .send({ email: target.email });
      expect(removed.status).toBe(200);
      expect(await getUserByEmail(target.email)).toBeUndefined();
      expect(await client('member').where({ email: target.email })).toHaveLength(0);
      expect(await client('api_token').where({ email: target.email })).toHaveLength(0);
      expect((await client('workspace').where({ id: ctx.workspace.id }).first()).memberCount).toBe(1);
    });

    it('does not remove a workspace owner or their memberships and sessions', async () => {
      const app = await buildTestApp();
      const ctx = await authenticate();
      const owner = await authenticate();
      const res = await request(app)
        .post('/api/user/access/remove')
        .set('Cookie', ctx.cookieHeader)
        .send({ email: owner.user.email });
      expect(res.status).toBe(409);
      expect(res.body.message).toMatch(/transfer workspace ownership/i);
      const client = await database.connect();
      if (!client) throw new Error('No DB connection');
      expect(await client('member').where({ email: owner.user.email })).toHaveLength(1);
      expect(await client('user_session').where({ email: owner.user.email })).toHaveLength(1);
    });
  });

  it('does not let a non-owner grant administrator', async () => {
    const app = await buildTestApp();
    const ctx = await authenticate({ permission: UserPermissionBits.ADMINISTRATOR });
    const target = await seedUser({ permission: UserPermissionBits.MANAGE_TEAM });
    const res = await request(app)
      .post('/api/user/permission/update')
      .set('Cookie', ctx.cookieHeader)
      .send({ email: target.email, permission: UserPermissionBits.ADMINISTRATOR });
    expect(res.status).toBe(400);
    expect((await getUserByEmail(target.email)).permission).toBe(UserPermissionBits.MANAGE_TEAM);
  });
});

describe('GET /api/admin/workspaces', () => {
  it('401 when unauthenticated', async () => {
    const app = await buildTestApp();
    const res = await request(app).get('/api/admin/workspaces');
    expect(res.status).toBe(401);
  });

  it('200 returns workspaces when authenticated', async () => {
    const app = await buildTestApp();
    const ctx = await adminAuth();
    const res = await request(app)
      .get('/api/admin/workspaces')
      .set('Cookie', ctx.cookieHeader);
    expect(res.status).toBe(200);
  });
});

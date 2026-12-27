import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createRequest, createResponse } from 'node-mocks-http';

import {
  getUserByEmail,
  updateUserPermission,
} from '../../../../../server/database/queries/user.js';

import { AuthorizationError } from '../../../../../shared/utils/errors.js';
import { PermissionsBits } from '../../../../../shared/permissions/bitFlags.js';

import permissionUpdateMiddleware from '../../../../../server/middleware/user/permission/update.js';

vi.mock('../../../../../server/database/queries/user.js');

describe('permissionUpdateMiddleware', () => {
  const email = 'KSJaay@lunalytics.xyz';

  let fakeRequest;
  let fakeResponse;

  beforeEach(() => {
    vi.resetAllMocks();

    fakeRequest = createRequest();
    fakeResponse = createResponse();

    fakeRequest.body = {
      email,
      permission: PermissionsBits.VIEW_MONITORS,
    };

    fakeResponse.locals = {
      user: {
        email: 'admin@lunalytics.xyz',
        displayName: 'Admin',
        permission: PermissionsBits.VIEW_MONITORS,
        isOwner: false,
      },
    };

    vi.mocked(getUserByEmail).mockResolvedValue({
      email,
      isOwner: false,
      permission: PermissionsBits.VIEW_MONITORS,
    });

    vi.mocked(updateUserPermission).mockResolvedValue();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should return 400 when email is missing', async () => {
    fakeRequest.body = {
      permission: PermissionsBits.VIEW_MONITORS,
    };

    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toBe(400);
    expect(fakeResponse._getData()).toEqual({
      message: 'Email is required',
    });

    expect(getUserByEmail).not.toHaveBeenCalled();
    expect(updateUserPermission).not.toHaveBeenCalled();
  });

  it('should return 400 when permission is missing', async () => {
    fakeRequest.body = { email };

    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toBe(400);
    expect(fakeResponse._getData()).toEqual({
      message: 'Invalid permission format',
    });

    expect(getUserByEmail).not.toHaveBeenCalled();
    expect(updateUserPermission).not.toHaveBeenCalled();
  });

  it('should allow a permission value of zero', async () => {
    fakeRequest.body = {
      email,
      permission: 0,
    };

    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toBe(200);
    expect(updateUserPermission).toHaveBeenCalledWith(email, 0);
  });

  it('should return 400 when permission contains undefined bits', async () => {
    fakeRequest.body = {
      email,
      permission: Number.MAX_SAFE_INTEGER,
    };

    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toBe(400);
    expect(fakeResponse._getData()).toEqual({
      message: 'Invalid permission format',
    });

    expect(getUserByEmail).not.toHaveBeenCalled();
    expect(updateUserPermission).not.toHaveBeenCalled();
  });

  it('should return 400 when a non-owner attempts to grant administrator permission', async () => {
    fakeRequest.body = {
      email,
      permission: PermissionsBits.ADMINISTRATOR,
    };

    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toBe(400);
    expect(fakeResponse._getData()).toEqual({
      message: 'Only owner can give administrator permission',
    });

    expect(getUserByEmail).not.toHaveBeenCalled();
    expect(updateUserPermission).not.toHaveBeenCalled();
  });

  it('should return 400 when a non-owner attempts to grant administrator with additional permissions', async () => {
    fakeRequest.body = {
      email,
      permission: PermissionsBits.ADMINISTRATOR | PermissionsBits.VIEW_MONITORS,
    };

    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toBe(400);
    expect(updateUserPermission).not.toHaveBeenCalled();
  });

  it('should allow an owner to grant administrator permission', async () => {
    fakeResponse.locals.user.isOwner = true;

    fakeRequest.body = {
      email,
      permission: PermissionsBits.ADMINISTRATOR,
    };

    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toBe(200);
    expect(updateUserPermission).toHaveBeenCalledWith(
      email,
      PermissionsBits.ADMINISTRATOR
    );
  });

  it('should return 404 when the target user does not exist', async () => {
    vi.mocked(getUserByEmail).mockResolvedValue(null);

    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toBe(404);
    expect(fakeResponse._getData()).toBe('Unable to find given user');
    expect(updateUserPermission).not.toHaveBeenCalled();
  });

  it('should return 403 when attempting to change the owner permissions', async () => {
    vi.mocked(getUserByEmail).mockResolvedValue({
      email,
      isOwner: true,
      permission: PermissionsBits.VIEW_MONITORS,
    });

    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toBe(403);
    expect(fakeResponse._getData()).toEqual(
      'Unable to change this users permission'
    );

    expect(updateUserPermission).not.toHaveBeenCalled();
  });

  it('should return 403 when a non-administrator attempts to assign MANAGE_TEAM', async () => {
    fakeRequest.body = {
      email,
      permission: PermissionsBits.MANAGE_TEAM,
    };

    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toBe(403);
    expect(fakeResponse._getData()).toBe(
      'Unable to update user as they have the same permissions as you'
    );

    expect(updateUserPermission).not.toHaveBeenCalled();
  });

  it('should return 403 when a non-administrator assigns MANAGE_TEAM with additional permissions', async () => {
    fakeRequest.body = {
      email,
      permission: PermissionsBits.MANAGE_TEAM | PermissionsBits.VIEW_MONITORS,
    };

    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toBe(403);
    expect(updateUserPermission).not.toHaveBeenCalled();
  });

  it('should allow an administrator to assign MANAGE_TEAM', async () => {
    fakeResponse.locals.user.permission = PermissionsBits.ADMINISTRATOR;

    fakeRequest.body = {
      email,
      permission: PermissionsBits.MANAGE_TEAM,
    };

    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toBe(200);
    expect(updateUserPermission).toHaveBeenCalledWith(
      email,
      PermissionsBits.MANAGE_TEAM
    );
  });

  it('should call getUserByEmail with the supplied email', async () => {
    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(getUserByEmail).toHaveBeenCalledWith(email);
  });

  it('should call updateUserPermission with the supplied email and permission', async () => {
    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(updateUserPermission).toHaveBeenCalledWith(
      email,
      PermissionsBits.VIEW_MONITORS
    );
  });

  it('should return 401 when updateUserPermission throws an AuthorizationError', async () => {
    vi.mocked(updateUserPermission).mockRejectedValue(
      new AuthorizationError('User does not exist')
    );

    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toBe(401);
  });

  it('should return 200 when the permission update succeeds', async () => {
    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toBe(200);
  });
});

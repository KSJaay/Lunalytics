import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { createRequest, createResponse } from 'node-mocks-http';

import {
  getUserByEmail,
  updateUserPermission,
} from '../../../../../server/database/queries/user';

import permissionUpdateMiddleware from '../../../../../server/middleware/user/permission/update';

import { AuthorizationError } from '../../../../../shared/utils/errors';
import { PermissionsBits } from '../../../../../shared/permissions/bitFlags';

vi.mock('../../../../../server/database/queries/user');

describe('permissionUpdateMiddleware - Middleware', () => {
  const email = 'KSJaay@lunalytics.xyz';

  let fakeRequest;
  let fakeResponse;

  beforeEach(() => {
    vi.resetAllMocks();

    const user = {
      email: 'KSJaay@lunalytics.xyz',
      displayName: 'KSJaay',
      permission: PermissionsBits.ADMINISTRATOR,
      isOwner: true,
    };

    fakeRequest = createRequest();
    fakeResponse = createResponse();

    fakeRequest.cookies = { session_token: 'test_token' };
    fakeRequest.body = { email, permission: 3 };

    fakeResponse.locals = { user };

    vi.mocked(getUserByEmail).mockResolvedValue({
      email,
      isOwner: false,
      permission: 3,
    });

    vi.mocked(updateUserPermission).mockResolvedValue();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should return 400 when email is not provided', async () => {
    fakeRequest.body = { permission: 3 };

    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toEqual(400);
    expect(fakeResponse._getData()).toEqual({
      message: 'Email is required',
    });

    expect(getUserByEmail).not.toHaveBeenCalled();
    expect(updateUserPermission).not.toHaveBeenCalled();
  });

  it('should return 400 when permission is not provided', async () => {
    fakeRequest.body = { email };

    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toEqual(400);
    expect(fakeResponse._getData()).toEqual({
      message: 'Invalid permission format',
    });

    expect(getUserByEmail).not.toHaveBeenCalled();
    expect(updateUserPermission).not.toHaveBeenCalled();
  });

  it('should return 400 when permission is zero', async () => {
    fakeRequest.body = {
      email,
      permission: 0,
    };

    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toEqual(400);
    expect(fakeResponse._getData()).toEqual({
      message: 'Invalid permission format',
    });

    expect(updateUserPermission).not.toHaveBeenCalled();
  });

  it('should return 400 when a non-owner attempts to grant administrator permission', async () => {
    fakeResponse.locals.user.isOwner = false;

    fakeRequest.body = {
      email,
      permission: PermissionsBits.ADMINISTRATOR,
    };

    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toEqual(400);
    expect(fakeResponse._getData()).toEqual({
      message: 'Only owner can give administrator permission',
    });

    expect(getUserByEmail).not.toHaveBeenCalled();
    expect(updateUserPermission).not.toHaveBeenCalled();
  });

  it('should return 400 when a non-owner attempts to grant administrator alongside other permissions', async () => {
    fakeResponse.locals.user.isOwner = false;

    fakeRequest.body = {
      email,
      permission: PermissionsBits.ADMINISTRATOR | PermissionsBits.READ_MESSAGES,
    };

    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toEqual(400);

    expect(fakeResponse._getData()).toEqual({
      message: 'Only owner can give administrator permission',
    });

    expect(updateUserPermission).not.toHaveBeenCalled();
  });

  it('should allow an owner to grant administrator permission', async () => {
    fakeRequest.body = {
      email,
      permission: PermissionsBits.ADMINISTRATOR,
    };

    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toEqual(200);

    expect(updateUserPermission).toHaveBeenCalledWith(
      email,
      PermissionsBits.ADMINISTRATOR
    );
  });

  it('should return 404 when the target user does not exist', async () => {
    vi.mocked(getUserByEmail).mockResolvedValue(null);

    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toEqual(404);
    expect(fakeResponse._getData()).toEqual('Unable to find given user');

    expect(updateUserPermission).not.toHaveBeenCalled();
  });

  it('should return 403 when attempting to change the owner permissions', async () => {
    vi.mocked(getUserByEmail).mockResolvedValue({
      email,
      isOwner: true,
      permission: PermissionsBits.ADMINISTRATOR,
    });

    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toEqual(403);

    expect(fakeResponse._getData()).toEqual(
      'Unable to change this users permission'
    );

    expect(updateUserPermission).not.toHaveBeenCalled();
  });

  it('should call getUserByEmail with the provided email', async () => {
    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(getUserByEmail).toHaveBeenCalledWith(email);
  });

  it('should call updateUserPermission with email and permission', async () => {
    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(updateUserPermission).toHaveBeenCalledWith(email, 3);
  });

  it('should return 401 when updateUserPermission throws an AuthorizationError', async () => {
    vi.mocked(updateUserPermission).mockRejectedValue(
      new AuthorizationError('User does not exist')
    );

    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toEqual(401);
  });

  it('should return 200 when the user permissions are successfully updated', async () => {
    await permissionUpdateMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toEqual(200);
  });
});

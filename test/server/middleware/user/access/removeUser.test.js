import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createRequest, createResponse } from 'node-mocks-http';

import {
  declineAccess,
  getUserByEmail,
} from '../../../../../server/database/queries/user.js';

import { AuthorizationError } from '../../../../../shared/utils/errors.js';
import { PermissionsBits } from '../../../../../shared/permissions/bitFlags.js';

import accessRemoveMiddleware from '../../../../../server/middleware/user/access/removeUser.js';

vi.mock('../../../../../server/database/queries/user.js');

describe('accessRemoveMiddleware', () => {
  const email = 'KSJaay@lunalytics.xyz';

  let fakeRequest;
  let fakeResponse;

  beforeEach(() => {
    vi.resetAllMocks();

    fakeRequest = createRequest();
    fakeResponse = createResponse();

    fakeRequest.body = { email };

    fakeResponse.locals = {
      user: {
        email: 'admin@lunalytics.xyz',
        permission: PermissionsBits.VIEW_MONITORS,
        isOwner: false,
      },
    };

    vi.mocked(getUserByEmail).mockResolvedValue({
      email,
      isOwner: false,
      permission: PermissionsBits.VIEW_MONITORS,
    });

    vi.mocked(declineAccess).mockResolvedValue();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should return 400 when email is missing', async () => {
    fakeRequest.body = {};

    await accessRemoveMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toBe(400);
    expect(getUserByEmail).not.toHaveBeenCalled();
    expect(declineAccess).not.toHaveBeenCalled();
  });

  it('should return 404 when the target user does not exist', async () => {
    vi.mocked(getUserByEmail).mockResolvedValue(null);

    await accessRemoveMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toBe(404);
    expect(fakeResponse._getData()).toBe('Unable to find given user');
    expect(declineAccess).not.toHaveBeenCalled();
  });

  it('should return 403 when attempting to remove the owner', async () => {
    vi.mocked(getUserByEmail).mockResolvedValue({
      email,
      isOwner: true,
      permission: PermissionsBits.VIEW_MONITORS,
    });

    await accessRemoveMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toBe(403);
    expect(fakeResponse._getData()).toBe('Unable to remove owner');
    expect(declineAccess).not.toHaveBeenCalled();
  });

  it('should return 403 when attempting to remove an administrator', async () => {
    vi.mocked(getUserByEmail).mockResolvedValue({
      email,
      isOwner: false,
      permission: PermissionsBits.ADMINISTRATOR,
    });

    await accessRemoveMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toBe(403);
    expect(fakeResponse._getData()).toBe(
      'Unable to change this users permission'
    );
    expect(declineAccess).not.toHaveBeenCalled();
  });

  it('should return 403 when the target has administrator and additional permissions', async () => {
    vi.mocked(getUserByEmail).mockResolvedValue({
      email,
      isOwner: false,
      permission: PermissionsBits.ADMINISTRATOR | PermissionsBits.VIEW_MONITORS,
    });

    await accessRemoveMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toBe(403);
    expect(declineAccess).not.toHaveBeenCalled();
  });

  it('should return 403 when attempting to remove a user with MANAGE_TEAM permission', async () => {
    vi.mocked(getUserByEmail).mockResolvedValue({
      email,
      isOwner: false,
      permission: PermissionsBits.MANAGE_TEAM,
    });

    await accessRemoveMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toBe(403);
    expect(fakeResponse._getData()).toBe(
      'Unable to remove user as they have the same permissions as you'
    );
    expect(declineAccess).not.toHaveBeenCalled();
  });

  it('should allow an administrator to remove a user with MANAGE_TEAM permission', async () => {
    fakeResponse.locals.user.permission = PermissionsBits.ADMINISTRATOR;

    vi.mocked(getUserByEmail).mockResolvedValue({
      email,
      isOwner: false,
      permission: PermissionsBits.MANAGE_TEAM,
    });

    await accessRemoveMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toBe(200);
    expect(declineAccess).toHaveBeenCalledWith(email);
  });

  it('should call getUserByEmail with the supplied email', async () => {
    await accessRemoveMiddleware(fakeRequest, fakeResponse);

    expect(getUserByEmail).toHaveBeenCalledWith(email);
  });

  it('should call declineAccess with the supplied email when removal is allowed', async () => {
    await accessRemoveMiddleware(fakeRequest, fakeResponse);

    expect(declineAccess).toHaveBeenCalledWith(email);
  });

  it('should return 401 when declineAccess throws an AuthorizationError', async () => {
    vi.mocked(declineAccess).mockRejectedValue(
      new AuthorizationError('User does not exist')
    );

    await accessRemoveMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toBe(401);
  });

  it('should return 200 when access is successfully removed', async () => {
    await accessRemoveMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toBe(200);
  });
});

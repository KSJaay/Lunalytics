import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createRequest, createResponse } from 'node-mocks-http';

import {
  declineAccess,
  getUserByEmail,
} from '../../../../../server/database/queries/user';

import { AuthorizationError } from '../../../../../shared/utils/errors';
import { PermissionsBits } from '../../../../../shared/permissions/bitFlags';
import accessRemoveMiddleware from '../../../../../server/middleware/user/access/removeUser';

vi.mock('../../../../../server/database/queries/user');

describe('accessRemoveMiddleware - Middleware', () => {
  const email = 'KSJaay@lunalytics.xyz';

  let fakeRequest;
  let fakeResponse;

  beforeEach(() => {
    vi.resetAllMocks();

    fakeRequest = createRequest();
    fakeResponse = createResponse();

    fakeRequest.body = { email };

    vi.mocked(getUserByEmail).mockResolvedValue({
      email,
      isOwner: false,
      permission: 0,
    });

    vi.mocked(declineAccess).mockResolvedValue();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should return 400 when email is not passed', async () => {
    fakeRequest.body = {};

    await accessRemoveMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toEqual(400);
    expect(getUserByEmail).not.toHaveBeenCalled();
    expect(declineAccess).not.toHaveBeenCalled();
  });

  it('should return 404 when the user does not exist', async () => {
    vi.mocked(getUserByEmail).mockResolvedValue(null);

    await accessRemoveMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toEqual(404);
    expect(fakeResponse._getData()).toEqual('Unable to find given user');
    expect(declineAccess).not.toHaveBeenCalled();
  });

  it('should return 403 when attempting to remove the owner', async () => {
    vi.mocked(getUserByEmail).mockResolvedValue({
      email,
      isOwner: true,
      permission: 0,
    });

    await accessRemoveMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toEqual(403);
    expect(fakeResponse._getData()).toEqual('Unable to remove owner');
    expect(declineAccess).not.toHaveBeenCalled();
  });

  it('should return 403 when attempting to remove an administrator', async () => {
    vi.mocked(getUserByEmail).mockResolvedValue({
      email,
      isOwner: false,
      permission: PermissionsBits.ADMINISTRATOR,
    });

    await accessRemoveMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toEqual(403);
    expect(fakeResponse._getData()).toEqual(
      'Unable to change this users permission'
    );
    expect(declineAccess).not.toHaveBeenCalled();
  });

  it('should return 403 when administrator has additional permissions', async () => {
    vi.mocked(getUserByEmail).mockResolvedValue({
      email,
      isOwner: false,
      permission: PermissionsBits.ADMINISTRATOR | PermissionsBits.READ_MESSAGES,
    });

    await accessRemoveMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toEqual(403);
    expect(declineAccess).not.toHaveBeenCalled();
  });

  it('should return 401 when declineAccess throws an AuthorizationError', async () => {
    vi.mocked(declineAccess).mockRejectedValue(
      new AuthorizationError('User does not exist')
    );

    await accessRemoveMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toEqual(401);
  });

  it('should call getUserByEmail with the provided email', async () => {
    await accessRemoveMiddleware(fakeRequest, fakeResponse);

    expect(getUserByEmail).toHaveBeenCalledWith(email);
  });

  it('should call declineAccess with email when the user is not an owner or administrator', async () => {
    await accessRemoveMiddleware(fakeRequest, fakeResponse);

    expect(declineAccess).toHaveBeenCalledWith(email);
  });

  it('should return 200 when access is successfully removed', async () => {
    await accessRemoveMiddleware(fakeRequest, fakeResponse);

    expect(fakeResponse.statusCode).toEqual(200);
  });
});

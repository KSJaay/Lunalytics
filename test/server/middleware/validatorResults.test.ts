import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../../../server/database/queries/user.js', () => ({
  signInUser: vi.fn(),
  registerUser: vi.fn(),
  updateUserAvatar: vi.fn(),
}));
vi.mock('../../../server/database/queries/session.js', () => ({
  createUserSession: vi.fn().mockResolvedValue('session'),
}));
vi.mock('../../../server/database/queries/invite.js', () => ({
  fetchInviteUsingId: vi.fn(),
  increaseInviteUses: vi.fn(),
}));
vi.mock('../../../server/database/queries/member.js', () => ({
  createMember: vi.fn(),
}));
vi.mock('../../../server/database/queries/tokens.js', () => ({
  apiTokenUpdate: vi.fn(),
}));
vi.mock('../../../server/database/queries/provider.js', () => ({
  createProvider: vi.fn(),
  fetchProvider: vi.fn(),
  updateProvider: vi.fn(),
  fetchProviders: vi.fn(),
}));
vi.mock('../../../shared/utils/cookies.js', () => ({
  setServerSideCookie: vi.fn(),
  setClientSideCookie: vi.fn(),
}));
vi.mock('../../../server/utils/uaParser.js', () => ({
  parseUserAgent: vi.fn().mockReturnValue({ device: 'test', data: {} }),
}));
vi.mock('../../../server/utils/config.js', () => ({
  default: { set: vi.fn() },
}));

import { mockReqResNext } from '../../_helpers/http.js';
import { signInUser, registerUser, updateUserAvatar } from '../../../server/database/queries/user.js';
import { apiTokenUpdate } from '../../../server/database/queries/tokens.js';
import { createProvider, fetchProvider, fetchProviders, updateProvider } from '../../../server/database/queries/provider.js';
import config from '../../../server/utils/config.js';
import login from '../../../server/middleware/auth/login.js';
import register from '../../../server/middleware/auth/register.js';
import updateToken from '../../../server/middleware/tokens/update.js';
import configureProvider from '../../../server/middleware/provider/configure.js';
import updateConfig from '../../../server/middleware/auth/config/update.js';
import updateAvatar from '../../../server/middleware/user/update/avatar.js';

beforeEach(() => {
  vi.clearAllMocks();
});

describe('auth validation call sites', () => {
  it.each([
    [{ email: 'invalid', password: 'password123' }, 'common.error.emailInvalid'],
    [{ email: 'user@example.com', password: 'short' }, 'common.error.passwordTooShort'],
    [{ email: 'user@example.com' }, 'Invalid input: expected string, received undefined'],
  ])('login rejects invalid input before querying the user: %j', async (body, message) => {
    const { req, res } = mockReqResNext({ method: 'POST', body });
    await login(req, res);
    expect(res._getStatusCode()).toBe(422);
    expect(res._getData()).toEqual({ message });
    expect(signInUser).not.toHaveBeenCalled();
  });

  it('login continues when both validators succeed', async () => {
    vi.mocked(signInUser).mockResolvedValue({ email: 'user@example.com', isVerified: true });
    const body = { email: 'user@example.com', password: 'password123' };
    const { req, res } = mockReqResNext({ method: 'POST', body });
    await login(req, res);
    expect(res._getStatusCode()).toBe(200);
    expect(signInUser).toHaveBeenCalledWith(body.email, body.password);
  });

  it.each([
    [{ email: 'invalid', username: 'Valid User', password: 'password123' }, 'common.error.emailInvalid'],
    [{ email: 'user@example.com', username: 'x', password: 'password123' }, 'common.error.usernameTooShort'],
    [{ email: 'user@example.com', username: 'Valid User', password: 'short' }, 'common.error.passwordTooShort'],
  ])('register checks every field before creating a user: %j', async (body, message) => {
    const { req, res } = mockReqResNext({ method: 'POST', body });
    await register(req, res);
    expect(res._getStatusCode()).toBe(422);
    expect(res._getData()).toEqual({ message });
    expect(registerUser).not.toHaveBeenCalled();
  });

  it('register continues when all validators succeed', async () => {
    const body = { email: 'user@example.com', username: 'Valid User', password: 'password123' };
    const { req, res } = mockReqResNext({ method: 'POST', body });
    await register(req, res);
    expect(res._getStatusCode()).toBe(200);
    expect(registerUser).toHaveBeenCalledWith(expect.objectContaining({
      email: body.email,
      displayName: body.username,
      password: body.password,
    }));
  });
});

describe('object-returning validation call sites', () => {
  it.each([
    ['Token', 200],
    ['', 400],
  ])('token edit with name %j responds %i', async (name, status) => {
    const { req, res } = mockReqResNext({
      method: 'POST',
      body: { token: 'token-id', name, permission: 0 },
    });
    res.locals.workspaceId = 'workspace';
    await updateToken(req, res);
    expect(res._getStatusCode()).toBe(status);
    expect(apiTokenUpdate).toHaveBeenCalledTimes(status === 200 ? 1 : 0);
  });

  it.each([
    ['client-id', 200],
    ['', 400],
  ])('provider configuration with client ID %j responds %i', async (clientId, status) => {
    vi.mocked(fetchProvider).mockResolvedValue(undefined);
    const { req, res } = mockReqResNext({
      method: 'POST',
      body: {
        clientId,
        clientSecret: 'client-secret',
        provider: 'github',
        data: { name: '', authUrl: '', tokenUrl: '', userInfoUrl: '' },
      },
    });
    res.locals.user = { email: 'user@example.com' };
    await configureProvider(req, res);
    expect(res._getStatusCode()).toBe(status);
    expect(createProvider).toHaveBeenCalledTimes(status === 200 ? 1 : 0);
    expect(updateProvider).not.toHaveBeenCalled();
    if (status === 400) {
      expect(res._getJSONData().error).toBe('common.error.clientIdRequired');
    }
  });

  it('valid configuration updates are persisted', async () => {
    const { req, res } = mockReqResNext({
      body: { register: false, nativeSignin: true },
    });
    await updateConfig(req, res);
    expect(res._getJSONData()).toEqual({ success: true });
    expect(config.set).toHaveBeenCalledWith('register', false);
    expect(config.set).toHaveBeenCalledWith('nativeSignin', true);
    expect(config.set).toHaveBeenCalledTimes(2);
  });

  it.each([{ register: 'yes' }, { nativeSignin: 'no' }])('invalid configuration is never persisted: %j', async (body) => {
    const { req, res } = mockReqResNext({ body });
    await updateConfig(req, res);
    expect(res._getStatusCode()).toBe(400);
    expect(res._getJSONData().error).toBe(
      'register' in body
        ? 'common.error.configRegisterInvalid'
        : 'common.error.configNativeSigninInvalid'
    );
    expect(config.set).not.toHaveBeenCalled();
  });

  it('preserves the SSO requirement when disabling native signin', async () => {
    vi.mocked(fetchProviders).mockResolvedValue([]);
    const { req, res } = mockReqResNext({ body: { nativeSignin: false } });
    await updateConfig(req, res);
    expect(res._getStatusCode()).toBe(400);
    expect(config.set).not.toHaveBeenCalled();
  });
});

describe('avatar validation call site', () => {
  it.each([
    ['Cat', 200],
    ['https://example.com/avatar.png', 200],
    [null, 200],
    ['invalid', 400],
  ])('avatar %j responds %i', async (avatar, status) => {
    const { req, res } = mockReqResNext({ body: { avatar } });
    res.locals.user = { email: 'user@example.com', avatar: 'Bear' };
    await updateAvatar(req, res);
    expect(res._getStatusCode()).toBe(status);
    if (status === 200) {
      expect(updateUserAvatar).toHaveBeenCalledExactlyOnceWith('user@example.com', avatar);
    } else {
      expect(updateUserAvatar).not.toHaveBeenCalled();
      expect(res._getData().isValidationError).toBe(true);
    }
  });
});

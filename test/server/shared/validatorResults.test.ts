import { describe, expect, it, vi } from 'vitest';

import validators from '../../../shared/validators/index.js';
import setupValidators from '../../../shared/validators/setup.js';
import ConfigValidator from '../../../shared/validators/config.js';
import TokenValidator from '../../../shared/validators/token.js';
import ProviderValidator from '../../../shared/validators/provider.js';
import PushoverValidator from '../../../shared/validators/notifications/pushover.js';

describe('validator result contracts', () => {
  it.each([
    ['email', 'user@example.com', 'invalid', 'common.error.emailInvalid'],
    ['username', 'Valid User', 'x', 'common.error.usernameTooShort'],
    ['password', 'password123', 'short', 'common.error.passwordTooShort'],
  ] as const)('%s returns parsed data or a validation error', (key, valid, invalid, message) => {
    expect(validators.auth[key](valid)).toBe(valid);
    expect(validators.auth[key](invalid)).toMatchObject({
      isValidationError: true,
      message,
    });
  });

  it.each([
    ['email', 'user@example.com', 'invalid', 'common.error.emailInvalid'],
    ['username', 'Valid User', 'x', 'common.error.usernameTooShort'],
    ['password', 'password123', 'short', 'common.error.passwordTooShort'],
  ] as const)('setup %s reports errors by field and keeps its boolean result', (key, valid, invalid, message) => {
    const setErrors = vi.fn();

    expect(setupValidators[key](invalid, setErrors)).toBe(true);
    expect(setErrors).toHaveBeenLastCalledWith({ [key]: message });
    expect(setupValidators[key](valid, setErrors)).toBe(false);
    expect(setErrors).toHaveBeenLastCalledWith({ [key]: '' });
  });

  it('config returns an object for both valid and invalid input', () => {
    expect(ConfigValidator({ register: true })).toEqual({ register: true });
    expect(ConfigValidator(JSON.parse('{"register":"yes"}'))).toMatchObject({
      isValidationError: true,
      message: 'common.error.configRegisterInvalid',
    });
  });

  it('token returns parsed data for valid edits, not false', () => {
    const input = { name: 'Token', token: 'token-id', permission: 0, isEdit: true };
    expect(TokenValidator(input)).toEqual(input);
    expect(TokenValidator({ ...input, name: '' })).toMatchObject({
      isValidationError: true,
      message: 'common.error.tokenNameRequired',
    });
  });

  it('provider returns parsed data for valid configuration, not false', () => {
    const input = { clientId: 'client-id', clientSecret: 'client-secret', provider: 'github' };
    expect(ProviderValidator(input)).toEqual(input);
    expect(ProviderValidator({ ...input, clientId: '' })).toMatchObject({
      isValidationError: true,
      message: 'common.error.clientIdRequired',
    });
    expect(ProviderValidator({ ...input, data: {} })).toEqual({
      ...input,
      data: {},
    });
    expect(ProviderValidator({ ...input, data: { name: '' } })).toEqual({
      ...input,
      data: { name: '' },
    });
    expect(ProviderValidator({ ...input, provider: 'custom', data: {} })).toMatchObject({
      isValidationError: true,
      message: 'common.error.customProviderNameRequired',
    });
    expect(ProviderValidator({ ...input, provider: 'custom', data: { name: '' } })).toMatchObject({
      isValidationError: true,
      message: 'common.error.customProviderNameRequired',
    });
    expect(ProviderValidator({ ...input, provider: 'custom', data: { name: 'Custom' } })).toEqual({
      ...input,
      provider: 'custom',
      data: { name: 'Custom' },
    });
  });

  it('avatar returns parsed strings or a validation error', () => {
    expect(validators.user.isAvatar('Cat')).toBe('Cat');
    expect(validators.user.isAvatar('https://example.com/avatar.png')).toBe('https://example.com/avatar.png');
    expect(validators.user.isAvatar('invalid')).toMatchObject({
      isValidationError: true,
    });
  });

  it('validates both Pushover form values and the saved numeric values', () => {
    const input = {
      friendlyName: 'Pushover',
      messageType: 'basic',
      token: 'app-token',
      data: { userKey: 'user-key', priority: '0', ttl: '12' },
    };

    const saved = PushoverValidator(input);
    expect(saved.data).toEqual({ userKey: 'user-key', priority: 0, ttl: 12 });
    expect(PushoverValidator(saved)).toEqual(saved);

    expect(() =>
      PushoverValidator({ ...input, data: { ...input.data, priority: '10' } })
    ).toThrow(expect.objectContaining({
      key: 'priority',
      message: 'common.error.invalidPushoverPriority',
    }));
  });
});

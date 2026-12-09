import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../../../app/services/axios', () => ({
  createPostRequest: vi.fn(),
}));
vi.mock('react-toastify', () => ({
  toast: { error: vi.fn(), success: vi.fn() },
}));
vi.mock('react', () => ({
  useState: vi.fn(),
}));

import { useState } from 'react';
import handleLogin from '../../../app/handlers/login';
import handleRegister from '../../../app/handlers/register';
import useSingleAuth from '../../../app/hooks/useSingleAuth';
import { createPostRequest } from '../../../app/services/axios';

beforeEach(() => {
  vi.clearAllMocks();
});

describe('login form validation', () => {
  it.each([
    ['email', { email: 'invalid', password: 'password123' }, 'common.error.emailInvalid'],
    ['password', { email: 'user@example.com', password: 'short' }, 'common.error.passwordTooShort'],
  ])('reports invalid %s without sending a request', async (key, inputs, message) => {
    const setErrors = vi.fn();
    const navigate = vi.fn();
    await handleLogin(inputs, setErrors, navigate);
    expect(setErrors).toHaveBeenCalledExactlyOnceWith({ [key]: message });
    expect(createPostRequest).not.toHaveBeenCalled();
    expect(navigate).not.toHaveBeenCalled();
  });

  it('submits when both fields are valid', async () => {
    vi.mocked(createPostRequest).mockResolvedValue({ status: 200 });
    const inputs = { email: 'user@example.com', password: 'password123' };
    const setErrors = vi.fn();
    const navigate = vi.fn();
    await handleLogin(inputs, setErrors, navigate);
    expect(createPostRequest).toHaveBeenCalledExactlyOnceWith('/api/auth/login', inputs);
    expect(navigate).toHaveBeenCalledExactlyOnceWith('/workspace/select');
    expect(setErrors).not.toHaveBeenCalled();
  });
});

describe('single auth input validation', () => {
  it.each([
    ['email', 'invalid', 'user@example.com', 'common.error.emailInvalid'],
    ['username', 'x', 'Valid User', 'common.error.usernameTooShort'],
    ['password', 'short', 'password123', 'common.error.passwordTooShort'],
  ])('sets and clears the %s field error', async (key, invalid, valid, message) => {
    let state = { inputs: {} as Record<string, string>, errors: {} as Record<string, string> };
    const setState = vi.fn((update: (previous: typeof state) => typeof state) => {
      state = update(state);
    });

    vi.mocked(useState)
      .mockReturnValueOnce([state, setState])
      .mockReturnValueOnce(['email', vi.fn()]);
    const form = useSingleAuth();

    await form.handleInput({ target: { id: key, value: invalid } });
    expect(state.errors).toEqual({ [key]: message });
    expect(state.inputs[key]).toBe(invalid);

    await form.handleInput({ target: { id: key, value: valid } });
    expect(state.errors).toEqual({ [key]: '' });
    expect(state.inputs[key]).toBe(valid);
  });
});

describe('registration validation errors', () => {
  it.each([
    ['common.error.usernameTooShort', { general: 'common.error.usernameTooShort' }],
    [{ username: 'common.error.usernameTooShort' }, { username: 'common.error.usernameTooShort' }],
  ])('preserves displayable server validation messages: %j', async (message, expected) => {
    vi.mocked(createPostRequest).mockRejectedValue({ response: { data: { message } } });
    const setErrors = vi.fn();
    const navigate = vi.fn();
    await handleRegister({
      email: 'user@example.com',
      username: 'Valid User',
      password: 'password123',
      confirmPassword: 'password123',
    }, setErrors, navigate, null);
    expect(setErrors).toHaveBeenCalledExactlyOnceWith(expected);
    expect(navigate).not.toHaveBeenCalled();
  });
});

// import type definitions
import type { Request, Response } from 'express';

// import local files
import { registerUser } from '../../database/queries/user.js';
import {
  setClientSideCookie,
  setServerSideCookie,
} from '../../../shared/utils/cookies.js';
import { handleError } from '../../utils/errors.js';
import { UnprocessableError } from '../../../shared/utils/errors.js';
import validators from '../../../shared/validators/index.js';
import { createUserSession } from '../../database/queries/session.js';
import { parseUserAgent } from '../../utils/uaParser.js';
import {
  fetchInviteUsingId,
  increaseInviteUses,
} from '../../database/queries/invite.js';
import {
  SESSION_TOKEN,
  WORKSPACE_ID_COOKIE,
} from '../../../shared/constants/cookies.js';
import { createMember } from '../../database/queries/member.js';

const register = async (request: Request, response: Response) => {
  try {
    const { email, username, password } = request.body;
    const invite = request?.query?.invite || request?.cookies?.invite;

    for (const key of ['email', 'username', 'password'] as const) {
      const result = validators.auth[key](request.body[key]);
      if (result.isValidationError) {
        throw new UnprocessableError(result.message);
      }
    }

    const data: any = {
      email: email.toLowerCase(),
      displayName: username,
      password,
      avatar: null,
      created_at: new Date().toISOString(),
    };

    if (invite) {
      const inviteData = await fetchInviteUsingId(invite);

      if (inviteData && !inviteData.paused) {
        const expiry =
          inviteData.expiresAt && new Date(inviteData.expiresAt).getTime();

        if (!expiry || expiry < Date.now()) {
          await increaseInviteUses(invite);
          data.isVerified = true;
          data.workspaceId = inviteData.workspaceId;
        }
      }
    }

    if (data.workspaceId) {
      await createMember(data);
      setClientSideCookie(response, WORKSPACE_ID_COOKIE, data.workspaceId);
    }

    await registerUser(data);

    const userAgent = request.headers['user-agent'];
    const agentData = parseUserAgent(userAgent);

    const sessionToken = await createUserSession(
      data.email,
      agentData.device,
      agentData.data
    );

    setServerSideCookie(
      response,
      SESSION_TOKEN,
      sessionToken,
      request.protocol === 'https'
    );

    if (data.isVerified) {
      return response.sendStatus(201);
    }

    return response.sendStatus(200);
  } catch (error) {
    return handleError(error, response);
  }
};

export default register;

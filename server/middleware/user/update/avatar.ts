// import type definitions
import type { Request, Response } from 'express';

// import local files
import { updateUserAvatar } from '../../../database/queries/user.js';
import { handleError } from '../../../utils/errors.js';
import validators from '../../../../shared/validators/index.js';

const userUpdateAvatar = async (request: Request, response: Response) => {
  try {
    const { user } = response.locals;

    const { avatar } = request.body;

    if (avatar !== null && (!avatar || user.avatar === avatar)) {
      return response.sendStatus(200);
    }

    if (avatar !== null) {
      const isInvalidAvatar = validators.user.isAvatar(avatar);

      if (
        typeof isInvalidAvatar !== 'string' &&
        isInvalidAvatar.isValidationError
      ) {
        return response.status(400).send(isInvalidAvatar);
      }
    }

    await updateUserAvatar(user.email, avatar);

    return response.sendStatus(200);
  } catch (error) {
    handleError(error, response);
  }
};

export default userUpdateAvatar;

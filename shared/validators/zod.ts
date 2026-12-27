import type { ZodType } from 'zod';
import { NotificationValidatorError } from '../utils/errors.js';

export interface ValidationError {
  isValidationError: true;
  key: string;
  message: string;
}

// Successful validation returns parsed data, which can also be truthy.
export const checkWithZod = (schema: any, value: unknown) => {
  try {
    const data = schema.parse(value);
    return data;
  } catch (error: any) {
    return {
      isValidationError: true,
      key: error?.issues?.[0]?.path?.[0] || 'unknown',
      message:
        error?.issues?.[0]?.message ||
        'Unknown error occurred during validation.',
    };
  }
};

export const checkNotificationWithZod = <T>(
  schema: ZodType<T>,
  value: unknown
): T => {
  const result = schema.safeParse(value);
  if (!result.success) {
    const issue = result.error.issues[0];
    const field = issue?.path.at(-1);
    throw new NotificationValidatorError(
      typeof field === 'string' ? field : 'unknown',
      issue?.message ?? 'Unknown error occurred during validation.'
    );
  }
  return result.data;
};

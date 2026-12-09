import * as zod from 'zod';
import { checkWithZod } from './zod.js';
import type { ValidationError } from './zod.js';

export interface ConfigValidatorInput {
  nativeSignin?: boolean;
  register?: boolean;
}

export interface ConfigValidatorOutput {
  isValidationError?: false;
  nativeSignin?: boolean;
  register?: boolean;
}

const zodConfigValidator = zod.object({
  nativeSignin: zod
    .boolean('common.error.configNativeSigninInvalid')
    .optional(),
  register: zod.boolean('common.error.configRegisterInvalid').optional(),
});

const ConfigValidator = ({
  nativeSignin,
  register,
}: ConfigValidatorInput): ConfigValidatorOutput | ValidationError =>
  checkWithZod(zodConfigValidator, { nativeSignin, register });

export default ConfigValidator;

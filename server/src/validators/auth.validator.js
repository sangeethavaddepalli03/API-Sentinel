const { z } = require('zod');

const name = z.string().trim().min(2).max(60);
const email = z.string().trim().toLowerCase().pipe(z.email().max(254));
// bcrypt ignores everything after 72 bytes.
const newPassword = z
  .string()
  .min(8, 'Password must contain at least 8 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .regex(
    /[^A-Za-z0-9\s]/,
    'Password must contain at least one special character',
  )
  .refine(
    (value) => Buffer.byteLength(value, 'utf8') <= 72,
    'Password is too long',
  );

module.exports = {
  register: z.strictObject({ name, email, password: newPassword }),
  login: z.strictObject({ email, password: z.string().min(1).max(200) }),
  updateProfile: z.strictObject({ name }),
  changePassword: z.strictObject({
    currentPassword: z.string().min(1).max(200),
    newPassword,
  }),
};

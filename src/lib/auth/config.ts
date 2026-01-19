export type AuthMode = 'password' | 'clerk' | 'both';

export const authConfig = {
  mode: (process.env.AUTH_MODE || 'password') as AuthMode,

  password: {
    enabled: ['password', 'both'].includes(process.env.AUTH_MODE || 'password'),
    loginPath: '/login'
  },

  clerk: {
    enabled: ['clerk', 'both'].includes(process.env.AUTH_MODE || 'password'),
    loginPath: '/auth/sign-in'
  }
} as const;

export function isPasswordAuthEnabled() {
  return authConfig.password.enabled;
}

export function isClerkAuthEnabled() {
  return authConfig.clerk.enabled;
}

export function getDefaultLoginPath() {
  if (authConfig.mode === 'clerk') return '/auth/sign-in';
  return '/login';
}

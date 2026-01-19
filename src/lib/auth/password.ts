const ADMIN_PASSWORD = 'admin123';

export function verifyPassword(input: string): boolean {
  return input === ADMIN_PASSWORD;
}

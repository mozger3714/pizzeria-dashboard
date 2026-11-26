export const ClientPermission = 'client';

export function isClient(user: any) {
  return user?.role === 'client';
}
